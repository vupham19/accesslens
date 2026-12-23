import { clearAuth, getToken, saveToken } from "@/lib/auth-storage";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

let refreshInFlight: Promise<string | null> | null = null;

async function fetchWithToken(
    url: string,
    options: RequestInit,
    token: string | null
) {
    const headers = new Headers(options.headers);

    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    } else {
        headers.delete("Authorization");
    }

    return fetch(url, {
        ...options,
        headers,
        credentials: "include",
    });
}

async function refreshAccessToken() {
    if (!refreshInFlight) {
        refreshInFlight = fetch(`${API_URL}/auth/refresh`, {
            method: "POST",
            credentials: "include",
        })
            .then(async (response) => {
                if (!response.ok) {
                    return null;
                }

                const data: unknown = await response.json();
                if (
                    typeof data !== "object" ||
                    data === null ||
                    !("token" in data) ||
                    typeof data.token !== "string"
                ) {
                    return null;
                }

                saveToken(data.token);
                return data.token;
            })
            .catch(() => null)
            .finally(() => {
                refreshInFlight = null;
            });
    }

    return refreshInFlight;
}

export async function apiFetch(
    url: string,
    options: RequestInit = {},
    onAuthExpired: () => void = () =>
        window.location.assign(new URL("/login", window.location.origin))
) {
    const response = await fetchWithToken(url, options, getToken());
    if (response.status !== 401) {
        return response;
    }

    const refreshedToken = await refreshAccessToken();
    if (!refreshedToken) {
        clearAuth();
        onAuthExpired();
        return response;
    }

    const retryResponse = await fetchWithToken(url, options, refreshedToken);
    if (retryResponse.status === 401) {
        clearAuth();
        onAuthExpired();
    }

    return retryResponse;
}
