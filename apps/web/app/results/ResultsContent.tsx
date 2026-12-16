"use client";

import { ScoreCard } from "@/components/report/ScoreCard";
import { SummaryCards } from "@/components/report/SummaryCards";
import { IssuesTable } from "@/components/report/IssuesTable";
import { useEffect, useState } from "react";
import { WcagBreakdown } from "@/components/report/WcagBreakdown";
import { Recommendations } from "@/components/report/Recommendations";
import Link from "next/link";
import { Button } from "@/components/ui/button";

import { getReport }
  from "@/lib/report-storage";
import { ReportDetails } from "@/components/report/ReportDetails";
import { ExportButton }
  from "@/components/report/ExportButton";

import {
  exportReport,
} from "@/lib/pdf-export";

export default function ResultsContent() {

  const [report, setReport] =
    useState<any>(null);

  useEffect(() => {
    setReport(getReport());
  }, []);

  if (!report) {
    return (
      <div className="rounded-xl border p-12 text-center">
        <h2 className="text-2xl font-semibold">
          No report found
        </h2>

        <p className="mt-2 text-muted-foreground">
          Run a scan from the homepage first.
        </p>
      </div>
    );
  }

  return (
    <>
      <p className="text-muted-foreground">
        Scanned URL: {report.scannedUrl}
      </p>
      <ExportButton
        onExport={() =>
          exportReport(report)
        }
      />
      <ReportDetails
        url={report.scannedUrl}
        score={report.score}
        issueCount={report.issues.length}
      />
      <ScoreCard score={report.score} />
      <SummaryCards
        critical={report.summary?.critical}
        warnings={report.summary?.warnings}
        passed={report.summary?.passed}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <WcagBreakdown />
        <Recommendations issues={report.issues} />
      </div>

      <IssuesTable issues={report.issues} />
      <Link href="/">
        <Button variant="outline">
          Run Another Scan
        </Button>
      </Link>
    </>
  );
}