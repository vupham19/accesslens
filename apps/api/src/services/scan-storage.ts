import { prisma } from "../lib/prisma.js";

export async function saveScan() {
  return prisma.scan.create({
    data: {
      url: "https://example.com",
      score: 92,
    },
  });
}