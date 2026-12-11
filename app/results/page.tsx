import { Suspense } from "react";
import ResultsContent from "./ResultsContent";

export default function ResultsPage() {
  return (
    <main className="container mx-auto max-w-6xl p-8 space-y-8">
      <h1 className="text-4xl font-bold">
        Accessibility Report
      </h1>

      <Suspense fallback={<p>Loading report...</p>}>
        <ResultsContent />
      </Suspense>
    </main>
  );
}