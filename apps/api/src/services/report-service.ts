export function buildReport(
    lighthouseResult: any
  ) {
    const lhr =
      lighthouseResult?.lhr;

    const accessibility =
      lhr?.categories?.accessibility;

    const audits =
      lhr?.audits ?? {};

    const failingAudits =
      Object.values(audits)
        .filter(
          (audit: any) =>
            audit.score !== null &&
            audit.score < 1
        )
        .slice(0, 20);

    return {
      score: Math.round(
        (accessibility?.score ?? 0) * 100
      ),

      issues:
        failingAudits.map(
          (audit: any) => ({
            rule: audit.title,
            description:
              audit.description,
            severity:
              audit.score === 0
                ? "Critical"
                : "Warning",
            status: "Failed",
          })
        ),
    };
  }