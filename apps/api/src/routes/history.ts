import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import {
    requireAuth,
    AuthRequest,
  } from "../middleware/auth-middleware.js";

const router = Router();

router.get("/", requireAuth, async (req: AuthRequest, res) => {
    const scans =
        await prisma.scan.findMany({
            where: {
                userId: req.userId,
            },
            include: {
                issues: true,
            },

            orderBy: {
                createdAt: "desc",
            },
        });

    res.json(scans);
});

export default router;