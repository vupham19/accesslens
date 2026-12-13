type Scan = {
    id: string;
    url: string;
    score: number;
    createdAt: string;
};

type Props = {
    scans: Scan[];
};

export function HistoryList({
    scans,
}: Props) {
    return (
        <div className="space-y-4">
            {scans.map((scan) => (
                <div
                    key={scan.id}
                    className="rounded-xl border p-4"
                >
                    <div className="font-semibold">
                        {scan.url}
                    </div>

                    <div className="text-sm text-muted-foreground">
                        Score: {scan.score}
                    </div>
                </div>
            ))}
        </div>
    );
}