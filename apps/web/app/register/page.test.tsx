import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import RegisterPage from "./page";

const { mockRegisterUser, mockPush } = vi.hoisted(() => ({
    mockRegisterUser: vi.fn(),
    mockPush: vi.fn(),
}));

vi.mock("next/navigation", () => ({
    useRouter: () => ({ push: mockPush }),
}));

vi.mock("@/services/auth-service", () => ({
    registerUser: mockRegisterUser,
}));

describe("RegisterPage", () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    it("submits credentials and navigates to login", async () => {
        const user = userEvent.setup();
        mockRegisterUser.mockResolvedValue({});
        render(<RegisterPage />);

        await user.type(
            screen.getByPlaceholderText("Email"),
            "new-person@example.com"
        );
        await user.type(
            screen.getByPlaceholderText("Password"),
            "new-password"
        );
        await user.click(
            screen.getByRole("button", { name: "Create Account" })
        );

        await waitFor(() => {
            expect(mockRegisterUser).toHaveBeenCalledWith(
                "new-person@example.com",
                "new-password"
            );
            expect(mockPush).toHaveBeenCalledWith("/login");
        });
    });

    it("displays the registration error", async () => {
        const user = userEvent.setup();
        mockRegisterUser.mockRejectedValue(
            new Error("Email is already registered")
        );
        render(<RegisterPage />);

        await user.click(
            screen.getByRole("button", { name: "Create Account" })
        );

        expect(
            await screen.findByText("Email is already registered")
        ).toBeInTheDocument();
        expect(mockPush).not.toHaveBeenCalled();
    });

    it("links to login", () => {
        render(<RegisterPage />);

        expect(screen.getByRole("link", { name: "Login" }))
            .toHaveAttribute("href", "/login");
    });

    it("links back to the home page", () => {
        render(<RegisterPage />);

        expect(screen.getByRole("link", { name: "Back to Home" }))
            .toHaveAttribute("href", "/");
    });

    it("disables the submit button while registration is in progress", async () => {
        const user = userEvent.setup();
        let resolveRegistration!: () => void;
        mockRegisterUser.mockImplementation(
            () =>
                new Promise<void>((resolve) => {
                    resolveRegistration = resolve;
                })
        );
        render(<RegisterPage />);

        await user.click(
            screen.getByRole("button", { name: "Create Account" })
        );

        expect(
            screen.getByRole("button", { name: "Creating Account..." })
        ).toBeDisabled();

        resolveRegistration();
        await waitFor(() => {
            expect(mockPush).toHaveBeenCalledWith("/login");
        });
    });
});
