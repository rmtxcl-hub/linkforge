import { test, expect } from "@playwright/test";
import { STAGES, stageUrl } from "./helpers";

// Required test #1: five-stage smoke.
test.describe("five-stage smoke", () => {
  for (const stage of STAGES) {
    test(`stage=${stage} loads and shows the fixture badge exactly once`, async ({ page }) => {
      const response = await page.goto(stageUrl(stage));
      expect(response?.ok()).toBe(true);
      await expect(page.getByText("DESIGN_FIXTURE")).toHaveCount(1);
    });
  }
});

// Required test #10 (first bullet): an unknown runId must not silently
// render the design fixture, even with ENABLE_DESIGN_FIXTURES on.
test("unknown runId does not render fixture content", async ({ page }) => {
  const response = await page.goto("/run/not-design-fixture");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("DESIGN_FIXTURE")).toHaveCount(0);
});
