import { prisma } from "../lib/prisma.js";

type Issue = {
    rule: string;
    description?: string;
    severity: string;
    status: string;
    category?: string;
};

export async function saveScan(
    url: string,
    score: number,
    issues: Issue[],
    userId: string
) {
    return prisma.scan.create({
        data: {
            url,
            score,
            user: {
                connect: {
                    id: userId,
                },
            },
            issues: {
                create: issues,
            },
        },

        include: {
            issues: true,
        },
    });
}