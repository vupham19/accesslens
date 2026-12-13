import { Router } from "express";

import { scanSchema }
from "../schemas/scan-schema";

import { runLighthouse }
from "../services/lighthouse-service";

import { buildReport }
from "../services/report-service";

const router = Router();

router.post("/", async (req, res) => {
  const parsed =
    scanSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      error: "Invalid URL",
    });
  }

  try {
    const lighthouseResult =
      await runLighthouse(
        parsed.data.url
      );

    const report =
      buildReport(
        lighthouseResult
      );

    return res.json(report);
  } catch {
    return res.status(500).json({
      error:
        "Scan failed",
    });
  }
});

export default router;