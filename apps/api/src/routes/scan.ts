import { Router } from "express";

import { scanSchema }
    from "../schemas/scan-schema";

import { runLighthouse }
    from "../services/lighthouse-service";

import { buildReport }
    from "../services/report-service";
import { saveScan } from "../services/scan-storage.js";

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

        await saveScan(
            parsed.data.url,
            report.score,
            report.issues
        );

        return res.json({
            scannedUrl: parsed.data.url,
            ...report,
        });
    } catch {
        return res.status(500).json({
            error:
                "Scan failed",
        });
    }
});

export default router;