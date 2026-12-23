import { beforeEach, describe, expect, it, vi } from "vitest";
import { clearAuth, getToken, getUser, saveToken, saveUser } from "@/lib/auth-storage";
import { apiFetch } from "./api-fetch";

function jsonResponse(body: unknown, status: number) {
    return new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json" },
    });
}

describe("apiFetch", () => {
    beforeEach(() => {
        clearAuth();
        vi.restoreAllMocks();
    });

    it("refreshes after one 401 and retries with the new access token", async () => {
        saveToken("expired-token");
        const fetchMock = vi.fn()
            .mockResolvedValueOnce(jsonResponse({ error: "Unauthorized" }, 401))
            .mockResolvedValueOnce(jsonResponse({ token: "new-token" }, 200))
            .mockResolvedValueOnce(jsonResponse({ scans: [] }, 200));
        vi.stubGlobal("fetch", fetchMock);

        const response = await apiFetch("https://api.example.test/history");

        expect(response.status).toBe(200);
        expect(fetchMock).toHaveBeenCalledTimes(3);
        const firstRequestOptions = fetchMock.mock.calls[0]?.[1];
        expect(firstRequestOptions?.credentials).toBe("include");
        expect(new Headers(firstRequestOptions?.headers).get("Authorization"))
            .toBe("Bearer expired-token");
        expect(String(fetchMock.mock.calls[1]?.[0])).toMatch(/\/auth\/refresh$/);
        expect(fetchMock.mock.calls[1]?.[1]).toMatchObject({
            method: "POST",
            credentials: "include",
        });
        const retryOptions = fetchMock.mock.calls[2]?.[1];
        expect(new Headers(retryOptions?.headers).get("Authorization"))
            .toBe("Bearer new-token");
        expect(getToken()).toBe("new-token");
    });

    it("clears local auth and redirects when refresh fails", async () => {
        saveToken("expired-token");
        saveUser({ id: "user-1" });
        const fetchMock = vi.fn()
            .mockResolvedValueOnce(jsonResponse({ error: "Unauthorized" }, 401))
            .mockResolvedValueOnce(jsonResponse({ error: "Unauthorized" }, 401));
        vi.stubGlobal("fetch", fetchMock);
        const onAuthExpired = vi.fn();

        const response = await apiFetch(
            "https://api.example.test/history",
            {},
            onAuthExpired
        );

        expect(response.status).toBe(401);
        expect(fetchMock).toHaveBeenCalledTimes(2);
        expect(getToken()).toBeNull();
        expect(getUser()).toBeNull();
        expect(onAuthExpired).toHaveBeenCalledOnce();
    });

    it("does not refresh repeatedly when the retried request is still unauthorized", async () => {
        saveToken("expired-token");
        const fetchMock = vi.fn()
            .mockResolvedValueOnce(jsonResponse({}, 401))
            .mockResolvedValueOnce(jsonResponse({ token: "new-token" }, 200))
            .mockResolvedValueOnce(jsonResponse({}, 401));
        vi.stubGlobal("fetch", fetchMock);
        const onAuthExpired = vi.fn();

        const response = await apiFetch(
            "https://api.example.test/history",
            {},
            onAuthExpired
        );

        expect(response.status).toBe(401);
        expect(fetchMock).toHaveBeenCalledTimes(3);
        expect(getToken()).toBeNull();
        expect(onAuthExpired).toHaveBeenCalledOnce();
    });
});
