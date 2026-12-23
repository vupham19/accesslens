import { beforeEach, describe, expect, it, vi } from "vitest";

import { loginUser, registerUser } from "./auth-service";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("auth service", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("returns the login response when the API responds with JSON", async () => {
    const loginResponse = {
      token: "session-token",
      user: { id: "user-1", email: "person@example.com" },
    };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(loginResponse)));

    await expect(
      loginUser("person@example.com", "password")
    ).resolves.toEqual(loginResponse);
  });

  it("preserves an expected API error message and its HTTP status", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ error: "Invalid credentials" }, 401))
    );

    await expect(
      loginUser("person@example.com", "wrong-password")
    ).rejects.toMatchObject({
      message: "Invalid credentials",
      status: 401,
    });
  });

  it("does not expose an HTML error response to the user", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("<html>upstream failure</html>", {
          status: 502,
          headers: { "Content-Type": "text/html" },
        })
      )
    );

    await expect(
      loginUser("person@example.com", "password")
    ).rejects.toMatchObject({
      message: "The service is temporarily unavailable. Please try again later.",
      status: 502,
    });
  });

  it("does not treat a successful HTML response as a login success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("<html>sign in</html>", {
          status: 200,
          headers: { "Content-Type": "text/html" },
        })
      )
    );

    await expect(
      loginUser("person@example.com", "password")
    ).rejects.toMatchObject({
      message: "Login failed. Please try again.",
      status: 200,
    });
  });

  it("uses a friendly fallback for malformed JSON error responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("{not valid json", {
          status: 400,
          headers: { "Content-Type": "application/json" },
        })
      )
    );

    await expect(
      registerUser("person@example.com", "password")
    ).rejects.toMatchObject({
      message: "Registration failed. Please try again.",
      status: 400,
    });
  });

  it("uses a friendly message when the network request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

    await expect(
      loginUser("person@example.com", "password")
    ).rejects.toMatchObject({
      message:
        "Unable to connect to the service. Please check your connection and try again.",
    });
  });
});
