import { mockReport } from "@/lib/mock-report";

import { ScoreCard } from "@/components/report/ScoreCard";
import { SummaryCards } from "@/components/report/SummaryCards";
import { IssuesTable } from "@/components/report/IssuesTable";

export default function ResultsPage() {
  return (
    <main className="container mx-auto max-w-6xl p-8 space-y-8">
      <h1 className="text-4xl font-bold">
        Accessibility Report
      </h1>

      <ScoreCard
        score={mockReport.score}
      />

      <SummaryCards
        critical={
          mockReport.summary.critical
        }
        warnings={
          mockReport.summary.warnings
        }
        passed={
          mockReport.summary.passed
        }
      />

      <IssuesTable
        issues={mockReport.issues}
      />
    </main>
  );
}