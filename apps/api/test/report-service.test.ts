import assert from "node:assert/strict";
import { test } from "node:test";
import { buildReport } from "../src/services/report-service.js";

test("builds accessibility issues with mapped categories and severities", () => {
  const report = buildReport({
    lhr: {
      categories: {
        accessibility: { score: 0.876 },
      },
      audits: {
        "color-contrast": {
          id: "color-contrast",
          title: "Contrast",
          description: "Text has low contrast.",
          score: 0,
        },
        "button-name": {
          id: "button-name",
          title: "Button name",
          description: "Button has no accessible name.",
          score: 0.5,
        },
        "new-audit": {
          id: "new-audit",
          title: "New audit",
          description: "Unmapped issue.",
          score: 0,
        },
        passed: { title: "Passed", score: 1 },
        notApplicable: { title: "Not applicable", score: null },
      },
    },
  });

  assert.deepEqual(report, {
    score: 88,
    summary: { critical: 2, warnings: 1, passed: 2 },
    issues: [
      {
        rule: "Contrast",
        description: "Text has low contrast.",
        severity: "Critical",
        status: "Failed",
        category: "Perceivable",
      },
      {
        rule: "Button name",
        description: "Button has no accessible name.",
        severity: "Warning",
        status: "Failed",
        category: "Operable",
      },
      {
        rule: "New audit",
        description: "Unmapped issue.",
        severity: "Critical",
        status: "Failed",
        category: "Other",
      },
    ],
  });
});

test("returns a zero-score empty report for empty or malformed Lighthouse output", () => {
  for (const result of [undefined, null, {}, { lhr: {} }, { lhr: { audits: {} } }]) {
    assert.deepEqual(buildReport(result), {
      score: 0,
      summary: { critical: 0, warnings: 0, passed: 0 },
      issues: [],
    });
  }
});
