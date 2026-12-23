import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";

test("generated Prisma Client exposes the refresh-token model", async () => {
  const prisma = new PrismaClient();

  try {
    assert.ok(prisma.refreshToken);
  } finally {
    await prisma.$disconnect();
  }
});
