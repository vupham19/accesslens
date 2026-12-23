import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ScanForm } from "./ScanForm";
import type { ScanResponse } from "@/types/report";

const { mockRunScan, mockSaveReport, mockPush } = vi.hoisted(() => ({
    mockRunScan: vi.fn(),
    mockSaveReport: vi.fn(),
    mockPush: vi.fn(),
}));

vi.mock("next/navigation", () => ({
    useRouter: () => ({ push: mockPush }),
}));

vi.mock("@/services/scan-service", () => ({
    runScan: mockRunScan,
}));

vi.mock("@/lib/report-storage", () => ({
    saveReport: mockSaveReport,
}));

describe("ScanForm", () => {
    beforeEach(() => {
        vi.resetAllMocks();
    });

    it("shows a validation message and does not run a scan for an invalid URL", async () => {
        const user = userEvent.setup();
        render(<ScanForm />);

        await user.type(
            screen.getByPlaceholderText("https://example.com"),
            "not a URL"
        );
        const scanButton = screen.getByRole("button", {
            name: "Run Accessibility Scan",
        });
        expect(scanButton).toHaveClass("cursor-pointer");
        await user.click(scanButton);

        expect(
            await screen.findByText("Please enter a valid URL")
        ).toBeInTheDocument();
        expect(mockRunScan).not.toHaveBeenCalled();
    });

    it("provides the scan form anchor target used by the home CTA", () => {
        render(<ScanForm />);

        const scanButton = screen.getByRole("button", {
            name: "Run Accessibility Scan",
        });
        expect(scanButton.closest("form")).toHaveAttribute("id", "scan-form");
    });

    it("runs a scan, saves the report, and navigates to the results", async () => {
        const user = userEvent.setup();
        const report: ScanResponse = {
            score: 92,
            scannedUrl: "https://example.com",
            issues: [],
        };
        mockRunScan.mockResolvedValue(report);
        render(<ScanForm />);

        await user.type(
            screen.getByPlaceholderText("https://example.com"),
            "https://example.com"
        );
        await user.click(
            screen.getByRole("button", {
                name: "Run Accessibility Scan",
            })
        );

        await waitFor(() => {
            expect(mockRunScan).toHaveBeenCalledWith(
                "https://example.com"
            );
            expect(mockSaveReport).toHaveBeenCalledWith(report);
            expect(mockPush).toHaveBeenCalledWith("/results");
        });
    });

    it("shows a disabled loading button while the scan is pending", async () => {
        const user = userEvent.setup();
        const report: ScanResponse = {
            score: 92,
            scannedUrl: "https://example.com",
            issues: [],
        };
        let resolveScan!: (value: ScanResponse) => void;
        mockRunScan.mockImplementation(
            () =>
                new Promise<ScanResponse>((resolve) => {
                    resolveScan = resolve;
                })
        );
        render(<ScanForm />);

        await user.type(
            screen.getByPlaceholderText("https://example.com"),
            "https://example.com"
        );
        await user.click(
            screen.getByRole("button", {
                name: "Run Accessibility Scan",
            })
        );

        const loadingButton = screen.getByRole("button", {
            name: "Running Accessibility Scan...",
        });
        expect(loadingButton).toBeDisabled();

        resolveScan(report);
        await waitFor(() => {
            expect(mockPush).toHaveBeenCalledWith("/results");
        });
    });
});
