import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { IssuesTable } from "./IssuesTable";

describe("IssuesTable", () => {
    it("renders issue details and severity styling in table rows", () => {
        render(
            <IssuesTable
                issues={[
                    {
                        rule: "color-contrast",
                        severity: "Critical",
                        status: "Needs review",
                        description: "Text has insufficient contrast.",
                        category: "Perceivable",
                    },
                    {
                        rule: "image-alt",
                        severity: "Passed",
                        status: "Passed",
                        description: "Images have alternative text.",
                        category: "Perceivable",
                    },
                ]}
            />
        );

        const table = screen.getByRole("table");
        for (const heading of [
            "Rule",
            "Severity",
            "Status",
            "Description",
            "Category",
        ]) {
            expect(
                within(table).getByRole("columnheader", { name: heading })
            ).toBeInTheDocument();
        }

        expect(within(table).getByText("color-contrast")).toBeInTheDocument();
        expect(
            within(table).getByText("Text has insufficient contrast.")
        ).toBeInTheDocument();
        expect(within(table).getByText("Needs review")).toBeInTheDocument();
        expect(within(table).getByText("Critical")).toHaveClass("text-red-600");
        expect(
            within(table).getByText("Passed", { selector: "span" })
        ).toHaveClass("text-green-600");
        expect(within(table).getAllByRole("row")).toHaveLength(3);
    });

    it("renders the table headers without issue rows when there are no issues", () => {
        render(<IssuesTable issues={[]} />);

        const table = screen.getByRole("table");
        expect(within(table).getByRole("columnheader", { name: "Rule" }))
            .toBeInTheDocument();
        expect(within(table).getAllByRole("row")).toHaveLength(1);
    });
});
