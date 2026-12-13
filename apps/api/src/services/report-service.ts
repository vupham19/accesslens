export function buildReport(
    lighthouseResult: any
) {
    const accessibility =
        lighthouseResult?.lhr?.categories?.accessibility;

    const score = Math.round(
        (accessibility?.score ?? 0) * 100
    );

    return {
        score,

        summary: {
            critical: 2,
            warnings: 5,
            passed: 18,
        },

        issues: [
            {
                rule: "Form labels",
                severity: "Critical",
                status: "Failed",
            },
            {
                rule: "ARIA label",
                severity: "Critical",
                status: "Failed",
            },
            {
                rule: "Color contrast",
                severity: "Warning",
                status: "Warning",
            },
        ],
    };
}