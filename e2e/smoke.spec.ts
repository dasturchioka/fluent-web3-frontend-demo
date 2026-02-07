import { test, expect } from "@playwright/test";

test.describe("Smoke tests", () => {
  test("page loads and shows main title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Web3 Explorer");
    await expect(page.getByRole("heading", { name: "Web3 Explorer" })).toBeVisible();
  });

  test("Connect Wallet button is present", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: /connect wallet/i })).toBeVisible();
  });

  test("shows disconnected prompt when no wallet", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(/connect a browser wallet/i)).toBeVisible();
  });

  test("responsive layout works on mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const heading = page.getByRole("heading", { name: "Web3 Explorer" });
    await expect(heading).toBeVisible();

    const button = page.getByRole("button", { name: /connect wallet/i });
    await expect(button).toBeVisible();

    // Verify the heading fits within the viewport
    const box = await heading.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(375);
  });
});
