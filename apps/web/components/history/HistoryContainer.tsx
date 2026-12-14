"use client";
import { useEffect, useState } from "react";
import { getScanHistory } from "@/services/history-service";

type Scan = {
    id: string;
    url: string;
    score: number;
    createdAt: string;
};

export function HistoryContainer() {
    const [scans, setScans] = useState<Scan[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadHistory();
    }, []);

    async function loadHistory() {
        try {
            const data =
                await getScanHistory();
            console.log('data', data);
            setScans(data);
        } catch {
            setError(
                "Failed to load scan history"
            );
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <p>Loading history...</p>
        );
    }

    if (error) {
        return (
            <p className="text-red-500">
                {error}
            </p>
        );
    }

    if (!scans.length) {
        return (
            <p>
                No scans found.
            </p>
        );
    }

    return (
        <div className="space-y-4">
            {scans.map((scan) => (
                <div
                    key={scan.id}
                    className="rounded-lg border p-4"
                >
                    <h2 className="font-semibold">
                        {scan.url}
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Score: {scan.score}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        {new Date(
                            scan.createdAt
                        ).toLocaleString()}
                    </p>
                </div>
            ))}
        </div>
    );
}