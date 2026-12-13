import { Card, CardContent } from "@/components/ui/card";

type Props = {
  critical: number;
  warnings: number;
  passed: number;
};

export function SummaryCards({
  critical,
  warnings,
  passed,
}: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <h3 className="text-sm text-muted-foreground">
            Critical
          </h3>

          <p className="text-4xl font-bold text-red-600">
            {critical}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h3 className="text-sm text-muted-foreground">
            Warnings
          </h3>

          <p className="text-4xl font-bold text-yellow-600">
            {warnings}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h3 className="text-sm text-muted-foreground">
            Passed
          </h3>

          <p className="text-4xl font-bold text-green-600">
            {passed}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}