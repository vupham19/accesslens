export function ReportLoading() {
    return (
        <div className="rounded-xl border p-12 text-center">
            <h2 className="text-2xl font-semibold">
                Running Accessibility Audit
            </h2>

            <p className="mt-2 text-muted-foreground">
                Analyzing website accessibility...
            </p>
        </div>
    );
}