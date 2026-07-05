import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/case-studies",
  "/testimonials",
  "/team",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/blog",
];

test.describe("production smoke suite", () => {
  for (const route of routes) {
    test(`loads ${route}`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator("#main-content")).toBeVisible();
      await expect(page).toHaveTitle(/Allianze Media|Services|Portfolio|Contact|Policy|Terms|Testimonials|Insights/);
    });
  }

  test("validates the contact form", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /request growth plan/i }).click();
    await expect(page.getByText(/please enter your full name/i)).toBeVisible();
  });

  test("supports theme switching", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /switch to light theme|switch to dark theme/i }).first().click();
    await expect(page.locator("html")).toHaveAttribute("class", /dark|light/);
  });

  test("serves the 404 route", async ({ page }) => {
    await page.goto("/missing-route");
    await expect(page.getByRole("heading", { name: /drifted off-campaign/i })).toBeVisible();
  });
});
