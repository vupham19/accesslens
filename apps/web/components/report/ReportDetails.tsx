import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

type Props = {
    url: string;
    score: number;
    issueCount: number;
};

export function ReportDetails({
    url,
    score,
    issueCount,
}: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    Scan Details
                </CardTitle>
            </CardHeader>

            <CardContent>
                <div className="grid gap-6 md:grid-cols-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Website
                        </p>

                        <p className="font-medium break-all">
                            {url}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Accessibility Score
                        </p>

                        <p className="font-medium">
                            {score}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Findings
                        </p>

                        <p className="font-medium">
                            {issueCount}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-muted-foreground">
                            Scan Date
                        </p>

                        <p className="font-medium">
                            {new Date().toLocaleString()}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}