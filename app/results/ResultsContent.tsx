"use client";

import { useSearchParams } from "next/navigation";

import { mockReport } from "@/lib/mock-report";
import { ScoreCard } from "@/components/report/ScoreCard";
import { SummaryCards } from "@/components/report/SummaryCards";
import { IssuesTable } from "@/components/report/IssuesTable";
import { useEffect, useState } from "react";

import { getReport }
  from "@/lib/report-storage";

export default function ResultsContent() {
  const searchParams = useSearchParams();

  const scannedUrl =
    searchParams.get("url") ?? "example.com";
  const [report, setReport] =
    useState<any>(null);

  useEffect(() => {
    setReport(getReport());
  }, []);

  if (!report) {
    return (
      <p>
        No report available.
      </p>
    );
  }

  return (
    <>
      <p className="text-muted-foreground">
        Scanned URL: {scannedUrl}
      </p>

      <ScoreCard score={report.score} />

      <SummaryCards
        critical={report.summary.critical}
        warnings={report.summary.warnings}
        passed={report.summary.passed}
      />

      <IssuesTable issues={report.issues} />
    </>
  );
}