import { PrismaClient } from "@prisma/client";

const client = new PrismaClient();

if (typeof client.refreshToken?.create !== "function") {
  throw new Error(
    "Generated Prisma Client is missing the RefreshToken model. Run `prisma generate --schema prisma/schema.prisma` from the API service root."
  );
}

export const prisma = client;
