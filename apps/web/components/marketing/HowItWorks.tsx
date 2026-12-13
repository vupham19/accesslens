export function HowItWorks() {
    const steps = [
      "Enter a website URL",
      "Run an accessibility analysis",
      "Review findings and recommendations",
      "Download compliance reports"
    ];

    return (
      <section className="container mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center">
          How It Works
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-xl border p-6 text-center"
            >
              <div className="text-3xl font-bold">
                {index + 1}
              </div>

              <p className="mt-4">{step}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }