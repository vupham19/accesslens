import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="text-6xl font-bold text-center">
        AccessLens
      </h1>

      <p className="mt-4 max-w-2xl text-center text-muted-foreground">
        Scan websites, discover accessibility issues, and generate
        actionable WCAG compliance reports.
      </p>

      <div className="mt-8">
        <Button size="lg">
          Start Audit
        </Button>
      </div>
    </main>
  );
}