import { ScanResponse } from "@/types/report";

const API_URL =
        process.env.NEXT_PUBLIC_API_URL;
export async function runScan(
    url: string
): Promise<ScanResponse> {

    const response = await fetch(
        `${API_URL}/scan`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                url,
            }),
        }
    );

    if (!response.ok) {
        throw new Error(
            "Failed to run scan"
        );
    }

    return response.json();
}