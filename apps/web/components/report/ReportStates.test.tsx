import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ReportError } from "./ReportError";
import { ReportLoading } from "./ReportLoading";

describe("report loading and error states", () => {
    it("explains that the accessibility audit is running", () => {
        render(<ReportLoading />);

        expect(
            screen.getByRole("heading", {
                name: "Running Accessibility Audit",
            })
        ).toBeInTheDocument();
        expect(
            screen.getByText("Analyzing website accessibility...")
        ).toBeInTheDocument();
    });

    it("shows the report error and its supplied message", () => {
        render(<ReportError message="The report could not be retrieved." />);

        expect(
            screen.getByRole("heading", { name: "Unable to Load Report" })
        ).toBeInTheDocument();
        expect(
            screen.getByText("The report could not be retrieved.")
        ).toBeInTheDocument();
    });
});
