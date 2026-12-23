import { HistoryContainer } from "@/components/history/HistoryContainer";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HistoryPage() {
    return (
        <main className="container mx-auto p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-4xl font-bold">
                    Scan History
                </h1>

                <Button asChild variant="outline">
                    <Link href="/">
                        Return to Home
                    </Link>
                </Button>
            </div>

            <HistoryContainer />
        </main>
    );
}