"use client";

import { useSearchParams } from "next/navigation";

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
        Scanned URL: {scannedUrl}
      </p>

      <ScoreCard score={report.score} />

      <SummaryCards
        critical={report.summary.critical}
        warnings={report.summary.warnings}
        passed={report.summary.passed}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <WcagBreakdown />
        <Recommendations />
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