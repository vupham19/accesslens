import { HistoryContainer } from "@/components/history/HistoryContainer";

export default function HistoryPage() {
    return (
        <main className="container mx-auto p-8">
            <h1 className="text-4xl font-bold">
                Scan History
            </h1>

            <HistoryContainer />
        </main>
    );
}