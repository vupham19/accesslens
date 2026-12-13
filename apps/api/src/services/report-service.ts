export function buildReport(
    lighthouseResult: any
  ) {
    const accessibility =
      lighthouseResult?.lhr
        ?.categories
        ?.accessibility;

    return {
      score:
        Math.round(
          accessibility.score * 100
        ),
    };
  }