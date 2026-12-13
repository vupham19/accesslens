import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function DashboardPreview() {
  return (
    <section className="container mx-auto px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Accessibility Dashboard
        </h2>

        <Card className="shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>example.com</CardTitle>

              <Badge
                className="bg-green-100 text-green-700"
              >
                Score: 92
              </Badge>
            </div>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between rounded-lg border p-4">
                <span>Image Alt Text Coverage</span>
                <span>✅ Passed</span>
              </div>

              <div className="flex justify-between rounded-lg border p-4">
                <span>Color Contrast</span>
                <span>⚠️ Warning</span>
              </div>

              <div className="flex justify-between rounded-lg border p-4">
                <span>Form Labels</span>
                <span>❌ Failed</span>
              </div>

              <div className="flex justify-between rounded-lg border p-4">
                <span>Keyboard Navigation</span>
                <span>✅ Passed</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}