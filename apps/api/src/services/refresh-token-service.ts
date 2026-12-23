import { createHash, randomBytes } from "node:crypto";
import { prisma } from "../lib/prisma.js";

const REFRESH_TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function hashRefreshToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function createRawRefreshToken() {
  return randomBytes(32).toString("base64url");
}

export async function createRefreshToken(
  userId: string,
  now = new Date()
) {
  const token = createRawRefreshToken();

  await prisma.refreshToken.create({
    data: {
      tokenHash: hashRefreshToken(token),
      userId,
      expiresAt: new Date(now.getTime() + REFRESH_TOKEN_TTL_MS),
    },
  });

  return token;
}

export async function rotateRefreshToken(
  token: string,
  now = new Date()
) {
  const previousTokenHash = hashRefreshToken(token);
  const nextToken = createRawRefreshToken();
  const nextTokenHash = hashRefreshToken(nextToken);
  const nextExpiresAt = new Date(now.getTime() + REFRESH_TOKEN_TTL_MS);

  return prisma.$transaction(async (transaction) => {
    const previousToken = await transaction.refreshToken.findUnique({
      where: { tokenHash: previousTokenHash },
    });

    if (
      !previousToken ||
      previousToken.revokedAt ||
      previousToken.expiresAt <= now
    ) {
      return null;
    }

    const revoked = await transaction.refreshToken.updateMany({
      where: {
        tokenHash: previousTokenHash,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      data: { revokedAt: now },
    });

    if (revoked.count !== 1) {
      return null;
    }

    await transaction.refreshToken.create({
      data: {
        tokenHash: nextTokenHash,
        userId: previousToken.userId,
        expiresAt: nextExpiresAt,
      },
    });

    return {
      token: nextToken,
      userId: previousToken.userId,
    };
  });
}

export async function revokeRefreshToken(
  token: string,
  now = new Date()
) {
  await prisma.refreshToken.updateMany({
    where: {
      tokenHash: hashRefreshToken(token),
      revokedAt: null,
    },
    data: { revokedAt: now },
  });
}
