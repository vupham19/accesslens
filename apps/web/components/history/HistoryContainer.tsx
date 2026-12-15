"use client";
import { useEffect, useState } from "react";
import { getScanHistory } from "@/services/history-service";
import { ReportLoading } from "../report/ReportLoading";
import { ReportError } from "../report/ReportError";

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
            <ReportLoading />
        );
    }

    if (error) {
        return (
            <ReportError
                message={error}
            />
        );
    }

    if (!scans.length) {
        return (
            <div className="rounded-lg border p-8 text-center">
                <h2 className="text-xl font-semibold">
                    No Accessibility Reports Yet
                </h2>

                <p className="mt-2 text-muted-foreground">
                    Run your first website scan
                    to get started.
                </p>
            </div>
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