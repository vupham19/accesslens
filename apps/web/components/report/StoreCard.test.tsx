import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ScoreCard } from "./ScoreCard";

describe("ScoreCard", () => {
    it("displays the accessibility score", () => {
        render(<ScoreCard score={92} />);

        expect(
            screen.getByText("Accessibility Score")
        ).toBeInTheDocument();

        expect(
            screen.getByText("92")
        ).toBeInTheDocument();
    });

    it("displays a score of zero", () => {
        render(<ScoreCard score={0} />);

        expect(
            screen.getByText("0")
        ).toBeInTheDocument();
    });

    it("displays a perfect score", () => {
        render(<ScoreCard score={100} />);

        expect(
            screen.getByText("100")
        ).toBeInTheDocument();
    });
});