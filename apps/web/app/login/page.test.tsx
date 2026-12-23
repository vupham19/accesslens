import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import LoginPage from "./page";

const { mockLoginUser, mockSaveToken, mockSaveUser, mockPush } = vi.hoisted(
    () => ({
        mockLoginUser: vi.fn(),
        mockSaveToken: vi.fn(),
        mockSaveUser: vi.fn(),
        mockPush: vi.fn(),
    })
);

vi.mock("next/navigation", () => ({
    useRouter: () => ({ push: mockPush }),
}));

vi.mock("@/services/auth-service", () => ({
    loginUser: mockLoginUser,
}));

vi.mock("@/lib/auth-storage", () => ({
    saveToken: mockSaveToken,
    saveUser: mockSaveUser,
}));

describe("LoginPage", () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    it("submits credentials, saves the returned session, and navigates to history", async () => {
        const user = userEvent.setup();
        const account = { id: "account-1", email: "person@example.com" };
        mockLoginUser.mockResolvedValue({
            token: "session-token",
            user: account,
        });
        render(<LoginPage />);

        await user.type(
            screen.getByPlaceholderText("Email"),
            "person@example.com"
        );
        await user.type(
            screen.getByPlaceholderText("Password"),
            "correct-password"
        );
        await user.click(screen.getByRole("button", { name: "Login" }));

        await waitFor(() => {
            expect(mockLoginUser).toHaveBeenCalledWith(
                "person@example.com",
                "correct-password"
            );
            expect(mockSaveToken).toHaveBeenCalledWith("session-token");
            expect(mockSaveUser).toHaveBeenCalledWith(account);
            expect(mockPush).toHaveBeenCalledWith("/history");
        });
    });

    it("displays the authentication error", async () => {
        const user = userEvent.setup();
        mockLoginUser.mockRejectedValue(new Error("Invalid credentials"));
        render(<LoginPage />);

        await user.type(
            screen.getByPlaceholderText("Email"),
            "person@example.com"
        );
        await user.type(
            screen.getByPlaceholderText("Password"),
            "wrong-password"
        );
        await user.click(screen.getByRole("button", { name: "Login" }));

        expect(
            await screen.findByText("Invalid credentials")
        ).toBeInTheDocument();
        expect(mockPush).not.toHaveBeenCalled();
    });

    it("links to registration", () => {
        render(<LoginPage />);

        expect(screen.getByRole("link", { name: "Create an account" }))
            .toHaveAttribute("href", "/register");
    });

    it("links back to the home page", () => {
        render(<LoginPage />);

        expect(screen.getByRole("link", { name: "Back to Home" }))
            .toHaveAttribute("href", "/");
    });

    it("shows its pending label while login is in progress", async () => {
        const user = userEvent.setup();
        let resolveLogin!: (value: { token: string; user: object }) => void;
        mockLoginUser.mockImplementation(
            () =>
                new Promise<{ token: string; user: object }>((resolve) => {
                    resolveLogin = resolve;
                })
        );
        render(<LoginPage />);

        await user.click(screen.getByRole("button", { name: "Login" }));

        expect(
            screen.getByRole("button", { name: "Logging in..." })
        ).toBeInTheDocument();

        resolveLogin({ token: "session-token", user: {} });
        await waitFor(() => {
            expect(mockPush).toHaveBeenCalledWith("/history");
        });
    });
});
