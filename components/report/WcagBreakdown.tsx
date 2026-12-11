import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const wcagScores = [
  {
    category: "Perceivable",
    score: 95,
  },
  {
    category: "Operable",
    score: 88,
  },
  {
    category: "Understandable",
    score: 90,
  },
  {
    category: "Robust",
    score: 93,
  },
];

export function WcagBreakdown() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          WCAG Breakdown
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {wcagScores.map((item) => (
          <div key={item.category}>
            <div className="mb-2 flex justify-between">
              <span>{item.category}</span>
              <span>{item.score}%</span>
            </div>

            <div className="h-3 rounded bg-muted">
              <div
                className="h-3 rounded bg-green-600"
                style={{
                  width: `${item.score}%`,
                }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}