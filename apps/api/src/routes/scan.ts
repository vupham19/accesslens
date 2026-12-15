import { Router } from "express";

import { scanSchema }
    from "../schemas/scan-schema.js";

import { runLighthouse }
    from "../services/lighthouse-service.js";

import { buildReport }
    from "../services/report-service.js";
import { saveScan } from "../services/scan-storage.js";
import {
    requireAuth,
    AuthRequest,
} from "../middleware/auth-middleware.js";

const router = Router();

router.post("/", requireAuth, async (req: AuthRequest, res) => {
    const parsed =
        scanSchema.safeParse(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            error: "Invalid URL",
        });
    }

    try {
        console.log("Starting scan");
        const lighthouseResult =
            await runLighthouse(
                parsed.data.url
            );
        console.log("Lighthouse completed");
        const report =
            buildReport(
                lighthouseResult
            );
        console.log("Report built");
        await saveScan(
            parsed.data.url,
            report.score,
            report.issues,
            req.userId!
        );
        console.log("Scan saved");
        return res.json({
            scannedUrl: parsed.data.url,
            ...report,
        });
    } catch (error) {
        console.error("SCAN ERROR:", error);

        return res.status(500).json({
            error:
                "Scan failed",
        });
    }
});

export default router;