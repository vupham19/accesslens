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

            <CardContent className="space-y-4">
                <div className="text-6xl font-bold text-green-600">
                    {score}
                </div>

                <div className="h-4 rounded bg-muted">
                    <div
                        className="h-4 rounded bg-green-600"
                        style={{
                            width: `${score}%`,
                        }}
                    />
                </div>
            </CardContent>

        </Card>
    );
}