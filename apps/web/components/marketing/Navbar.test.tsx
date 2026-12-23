import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { Navbar } from "./Navbar";

const { mockIsLoggedIn, mockSubscribeAuthState } = vi.hoisted(() => ({
    mockIsLoggedIn: vi.fn(),
    mockSubscribeAuthState: vi.fn(() => () => {}),
}));

vi.mock("@/lib/auth-storage", () => ({
    isLoggedIn: mockIsLoggedIn,
    logout: vi.fn(),
    subscribeAuthState: mockSubscribeAuthState,
}));

vi.mock("@/services/auth-service", () => ({
    logoutUser: vi.fn(),
}));

vi.mock("next/navigation", () => ({
    useRouter: () => ({ push: vi.fn() }),
}));

const hoverAndFocusClasses = [
    "hover:bg-nav-hover",
    "hover:text-white",
    "focus-visible:bg-nav-hover",
    "focus-visible:text-white",
    "focus-visible:ring-2",
];

describe("Navbar", () => {
    beforeEach(() => {
        mockIsLoggedIn.mockReset();
        mockIsLoggedIn.mockReturnValue(false);
    });

    it("uses consistent navy hover and focus styles for every menu link", async () => {
        const user = userEvent.setup();
        render(<Navbar />);

        await user.click(
            screen.getByRole("button", { name: "Open navigation menu" })
        );

        const links = [
            screen.getByRole("link", { name: "Home" }),
            screen.getByRole("link", { name: "Login" }),
            screen.getByRole("link", { name: "Register" }),
            screen.getByRole("link", { name: "Features" }),
            screen.getByRole("link", { name: "How It Works" }),
            screen.getByRole("link", { name: "About" }),
        ];

        for (const link of links) {
            expect(link).toHaveClass(...hoverAndFocusClasses);
        }

        const startScanLink = screen.getByRole("link", {
            name: "Start Free Scan",
        });
        expect(startScanLink).toHaveAttribute("href", "/#scan-form");
        expect(startScanLink).toHaveClass("cursor-pointer");
    });

    it("gives Logout the same hover styles and a pointer cursor", async () => {
        const user = userEvent.setup();
        mockIsLoggedIn.mockReturnValue(true);
        render(<Navbar />);

        await user.click(
            screen.getByRole("button", { name: "Open navigation menu" })
        );
        const logoutButton = await screen.findByRole("button", { name: "Logout" });

        expect(logoutButton).toHaveClass(
            "cursor-pointer",
            ...hoverAndFocusClasses
        );
    });
});
