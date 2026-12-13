import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Recommendations() {
  const recommendations = [
    "Add labels to form controls",
    "Improve color contrast for low-visibility text",
    "Provide aria-label for icon-only controls",
    "Add screen reader announcements for dynamic updates",
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Top Recommendations
        </CardTitle>
      </CardHeader>

      <CardContent>
        <ul className="space-y-3">
          {recommendations.map((item) => (
            <li
              key={item}
              className="flex gap-2"
            >
              <span>✅</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}