import { test, expect } from "@playwright/test";

test.describe("AccessLens Landing Page", () => {
    test("displays the homepage", async ({ page }) => {
        await page.goto("/");

        await expect(
            page.getByRole("heading", {
                name: /accessibility audits made simple/i,
            })
        ).toBeVisible();
    });

    test("displays the scan form", async ({ page }) => {
        await page.goto("/");

        await expect(
            page.getByRole("button", {
                name: /run accessibility scan/i,
            })
        ).toBeVisible();
    });

    test("navigates to login", async ({ page }) => {
        await page.goto("/");

        await page.getByRole("link", {
            name: "Login",
        }).click();

        await expect(page).toHaveURL(/\/login/);
    });
});