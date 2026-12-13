export async function getScanHistory() {
    const API_URL =
      process.env.NEXT_PUBLIC_API_URL;

    const response =
      await fetch(
        `${API_URL}/history`
      );

    if (!response.ok) {
      throw new Error(
        "Failed to fetch history"
      );
    }

    return response.json();
  }