import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";

  type Props = {
    score: number;
  };

  export function ScoreCard({
    score,
  }: Props) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            Accessibility Score
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="text-6xl font-bold text-green-600">
            {score}
          </div>
        </CardContent>
      </Card>
    );
  }