export function Features() {
    const features = [
      {
        title: "Automated Scanning",
        description:
          "Analyze websites using industry-standard accessibility testing."
      },
      {
        title: "WCAG Reports",
        description:
          "Generate actionable reports with prioritized fixes."
      },
      {
        title: "Accessibility Score",
        description:
          "Track compliance and monitor improvements over time."
      }
    ];

    return (
      <section className="container mx-auto px-6 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border p-6"
            >
              <h3 className="text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }