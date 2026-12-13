export const mockReport = {
    score: 92,

    summary: {
      critical: 2,
      warnings: 5,
      passed: 18,
    },

    issues: [
      {
        rule: "aria-label for icon buttons",
        severity: "Critical",
        status: "Failed",
      },
      {
        rule: "Screen reader announcements",
        severity: "Warning",
        status: "Warning",
      },
      {
        rule: "Keyboard focus visibility",
        severity: "Passed",
        status: "Passed",
      },
      {
        rule: "Form input labels",
        severity: "Critical",
        status: "Failed",
      },
      {
        rule: "Color contrast",
        severity: "Warning",
        status: "Warning",
      },
      {
        rule: "Image alt text",
        severity: "Passed",
        status: "Passed",
      },
    ],
  };