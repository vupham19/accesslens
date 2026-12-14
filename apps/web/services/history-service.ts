import {
    getToken,
  } from "@/lib/auth-storage";

  export async function getScanHistory() {
    const token =
      getToken();
    const response =
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/history`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );
    return response.json();
  }