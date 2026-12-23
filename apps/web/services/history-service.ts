import { apiFetch } from "@/services/api-fetch";

export async function getScanHistory() {
  const response = await apiFetch(
    `${process.env.NEXT_PUBLIC_API_URL}/history`
  );
  return response.json();
}