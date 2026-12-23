import assert from "node:assert/strict";
import { beforeEach, mock, test } from "node:test";

type RefreshRecord = {
  tokenHash: string;
  userId: string;
  expiresAt: Date;
  revokedAt: Date | null;
};

const records = new Map<string, RefreshRecord>();

const create = mock.fn(async ({ data }: { data: Omit<RefreshRecord, "revokedAt"> }) => {
  const record = { ...data, revokedAt: null };
  records.set(data.tokenHash, record);
  return record;
});

const findUnique = mock.fn(async ({ where }: { where: { tokenHash: string } }) =>
  records.get(where.tokenHash) ?? null
);

const updateMany = mock.fn(async ({
  where,
  data,
}: {
  where: {
    tokenHash: string;
    revokedAt?: null;
    expiresAt?: { gt: Date };
  };
  data: { revokedAt: Date };
}) => {
  const record = records.get(where.tokenHash);
  if (
    !record ||
    (where.revokedAt === null && record.revokedAt !== null) ||
    (where.expiresAt && record.expiresAt <= where.expiresAt.gt)
  ) {
    return { count: 0 };
  }

  record.revokedAt = data.revokedAt;
  return { count: 1 };
});

const refreshToken = { create, findUnique, updateMany };
const transaction = mock.fn(async (
  callback: (transaction: { refreshToken: typeof refreshToken }) => unknown
) => callback({ refreshToken }));

mock.module("../src/lib/prisma.js", {
  namedExports: {
    prisma: {
      refreshToken,
      $transaction: transaction,
    },
  },
});

const {
  createRefreshToken,
  revokeRefreshToken,
  rotateRefreshToken,
} = await import("../src/services/refresh-token-service.js");

beforeEach(() => {
  records.clear();
  create.mock.resetCalls();
  findUnique.mock.resetCalls();
  updateMany.mock.resetCalls();
  transaction.mock.resetCalls();
});

test("stores only a hash and replaces a refresh token on use", async () => {
  const now = new Date("2026-12-23T12:00:00.000Z");
  const oldToken = await createRefreshToken("user-1", now);
  const oldRecord = [...records.values()][0];

  assert.ok(oldRecord);
  assert.notEqual(oldRecord.tokenHash, oldToken);
  assert.equal(oldRecord.userId, "user-1");

  const rotated = await rotateRefreshToken(oldToken, now);

  assert.ok(rotated);
  assert.notEqual(rotated.token, oldToken);
  assert.equal(rotated.userId, "user-1");
  assert.equal([...records.values()][0]?.revokedAt?.getTime(), now.getTime());
  assert.equal(records.size, 2);
});

test("rejects a refresh token after it has already been rotated", async () => {
  const now = new Date("2026-12-23T12:00:00.000Z");
  const token = await createRefreshToken("user-1", now);

  assert.ok(await rotateRefreshToken(token, now));
  assert.equal(await rotateRefreshToken(token, now), null);
});

test("allows only one concurrent rotation of the same refresh token", async () => {
  const now = new Date("2026-12-23T12:00:00.000Z");
  const token = await createRefreshToken("user-1", now);

  const rotations = await Promise.all([
    rotateRefreshToken(token, now),
    rotateRefreshToken(token, now),
  ]);

  assert.equal(rotations.filter(Boolean).length, 1);
  assert.equal(records.size, 2);
});

test("revoked and expired tokens cannot be rotated", async () => {
  const now = new Date("2026-12-23T12:00:00.000Z");
  const revokedToken = await createRefreshToken("user-1", now);
  await revokeRefreshToken(revokedToken, now);
  assert.equal(await rotateRefreshToken(revokedToken, now), null);

  const expiredToken = await createRefreshToken("user-2", now);
  const expiredRecord = [...records.values()].find(
    (record) => record.userId === "user-2"
  );
  assert.ok(expiredRecord);
  expiredRecord.expiresAt = new Date(now.getTime() - 1);
  assert.equal(await rotateRefreshToken(expiredToken, now), null);
});
