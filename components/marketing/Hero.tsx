import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="container mx-auto px-6 py-32 text-center">
      <div className="max-w-4xl mx-auto">
        <span className="rounded-full border px-4 py-1 text-sm">
          Accessibility Testing Platform
        </span>

        <h1 className="mt-8 text-6xl font-bold tracking-tight">
          Accessibility audits
          <br />
          made simple.
        </h1>

        <p className="mt-6 text-xl text-muted-foreground">
          Scan websites, identify WCAG violations, and generate
          actionable accessibility reports in seconds.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Button size="lg">
            Start Free Scan
          </Button>

          <Button
            variant="outline"
            size="lg"
          >
            View Demo
          </Button>
        </div>
      </div>
    </section>
  );
}