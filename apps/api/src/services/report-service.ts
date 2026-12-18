import { wcagMapping } from "../utils/wcag-mapping.js";

export function buildReport(
    lighthouseResult: any
) {
    const lhr =
        lighthouseResult?.lhr;

    const accessibility =
        lhr?.categories?.accessibility;

    const audits =
        lhr?.audits ?? {};

    const issues =
        Object.values(audits)
            .filter(
                (audit: any) =>
                    audit.score !== null &&
                    audit.score < 1
            )
            .map((audit: any) => ({
                rule: audit.title,
                description:
                    audit.description,
                severity:
                    audit.score === 0
                        ? "Critical"
                        : "Warning",
                status: "Failed",
                category:
                    wcagMapping[
                    audit.id
                    ] ?? "Other"
            }));
    const critical =
        issues.filter(
            (issue) =>
                issue.severity === "Critical"
        ).length;

    const warnings =
        issues.filter(
            (issue) =>
                issue.severity === "Warning"
        ).length;

    const passed =
        Math.max(
            0,
            Object.keys(audits).length -
            issues.length
        );
    return {
        score: Math.round(
            (accessibility?.score ?? 0) * 100
        ),
        summary: {
            critical: critical,
            warnings: warnings,
            passed: passed,
        },
        issues: issues
    };
}