import { prisma } from "../lib/prisma.js";

type Issue = {
  rule: string;
  severity: string;
  status: string;
};

export async function saveScan(
  url: string,
  score: number,
  issues: Issue[]
) {
  return prisma.scan.create({
    data: {
      url,
      score,

      issues: {
        create: issues,
      },
    },

    include: {
      issues: true,
    },
  });
}