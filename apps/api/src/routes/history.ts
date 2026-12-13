import { Router } from "express";
import { prisma } from "../lib/prisma.js";

const router = Router();

router.get("/", async (_req, res) => {
  const scans =
    await prisma.scan.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

  res.json(scans);
});

export default router;