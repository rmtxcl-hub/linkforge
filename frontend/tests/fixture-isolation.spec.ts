import { test, expect } from "@playwright/test";

// Required test #10 (second bullet). Run ONLY via
// `npm run test:fixture-guard` (playwright.fixture-isolation.config.ts),
// which builds and starts the app in production mode WITHOUT setting
// ENABLE_DESIGN_FIXTURES. This is the negative case: fixtures absent,
// not "false" — proving the guard fails closed by default, not just when
// explicitly disabled.
test("production build with ENABLE_DESIGN_FIXTURES unset returns notFound for the fixture route", async ({
  page,
}) => {
  const response = await page.goto("/run/design-fixture");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("DESIGN_FIXTURE")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});
