import assert from "node:assert/strict";
import { mock, test } from "node:test";

let findUniqueResult: unknown;
let createUserResult: unknown;
let createScanResult: unknown;
let findUniqueError: unknown;

const findUnique = mock.fn(async () => {
  if (findUniqueError) {
    throw findUniqueError;
  }
  return findUniqueResult;
});
const create = mock.fn(async () => createUserResult);
const createScan = mock.fn(async () => createScanResult);

mock.module("../src/lib/prisma.js", {
  namedExports: {
    prisma: {
      user: { findUnique, create },
      scan: { create: createScan },
    },
  },
});

const { saveScan } = await import("../src/services/scan-storage.js");
const { createUser, findUserByEmail } = await import(
  "../src/services/user-service.js"
);

test("finds users by email and returns the Prisma result", async () => {
  const user = { id: "user-1", email: "reader@example.com", password: "hash" };
  findUniqueResult = user;
  findUniqueError = undefined;
  findUnique.mock.resetCalls();

  assert.equal(await findUserByEmail(user.email), user);
  assert.deepEqual(findUnique.mock.calls[0]?.arguments[0], {
    where: { email: user.email },
  });
});

test("creates users with the supplied email and hashed password", async () => {
  const user = { id: "user-1", email: "reader@example.com", password: "hash" };
  createUserResult = user;
  create.mock.resetCalls();

  assert.equal(await createUser(user.email, user.password), user);
  assert.deepEqual(create.mock.calls[0]?.arguments[0], {
    data: { email: user.email, password: user.password },
  });
});

test("persists scans and nested issues for the user", async () => {
  const savedScan = { id: "scan-1", issues: [] };
  createScanResult = savedScan;
  createScan.mock.resetCalls();
  const issues = [
    {
      rule: "Image alt",
      description: "Image is missing alternative text.",
      severity: "Critical",
      status: "Failed",
      category: "Perceivable",
    },
  ];

  assert.equal(
    await saveScan("https://example.com", 92, issues, "user-1"),
    savedScan
  );
  assert.deepEqual(createScan.mock.calls[0]?.arguments[0], {
    data: {
      url: "https://example.com",
      score: 92,
      user: { connect: { id: "user-1" } },
      issues: { create: issues },
    },
    include: { issues: true },
  });
});

test("propagates persistence failures instead of returning a success-shaped value", async () => {
  const error = new Error("database unavailable");
  findUniqueError = error;
  findUnique.mock.resetCalls();

  await assert.rejects(findUserByEmail("reader@example.com"), error);
  findUniqueError = undefined;
});
