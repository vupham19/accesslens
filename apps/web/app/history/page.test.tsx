import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import HistoryPage from "./page";

vi.mock("@/components/history/HistoryContainer", () => ({
    HistoryContainer: () => <div />,
}));

describe("HistoryPage", () => {
    it("provides a return-to-home link", () => {
        render(<HistoryPage />);

        expect(
            screen.getByRole("link", { name: "Return to Home" })
        ).toHaveAttribute("href", "/");
    });
});
