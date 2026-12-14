import { ScanResponse } from "@/types/report";
import { getToken } from "@/lib/auth-storage";

const API_URL =
        process.env.NEXT_PUBLIC_API_URL;
export async function runScan(
    url: string
): Promise<ScanResponse> {
    const token = getToken();
    const response = await fetch(
        `${API_URL}/scan`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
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