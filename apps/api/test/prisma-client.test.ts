import assert from "node:assert/strict";
import { test } from "node:test";
import { Prisma, PrismaClient } from "@prisma/client";

test("generated Prisma Client exposes the refresh-token model", async () => {
  const prisma = new PrismaClient();

  try {
    assert.ok(
      Prisma.dmmf.datamodel.models.some((model) => model.name === "RefreshToken"),
      "Prisma schema model RefreshToken is missing from the generated client"
    );
    assert.equal(
      typeof prisma.refreshToken?.create,
      "function",
      "generated Prisma Client is missing the refreshToken.create delegate"
    );
  } finally {
    await prisma.$disconnect();
  }
});
