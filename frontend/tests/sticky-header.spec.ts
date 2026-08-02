import { test, expect } from "@playwright/test";
import { STAGES, stageUrl } from "./helpers";

// Required test #3: sticky-header regression. This is the exact check
// that caught the real overflow-x:hidden bug during manual testing —
// hidden turns <body> into its own scroll container (CSS spec: setting
// overflow-x forces overflow-y to auto), which silently breaks
// position:sticky relative to the real viewport. Regression-proofs the
// fix (overflow-x: clip in app/globals.css).
test.describe("sticky header stays pinned after a real scroll", () => {
  for (const stage of STAGES) {
    test(`stage=${stage}`, async ({ page }) => {
      await page.goto(stageUrl(stage));
      const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.evaluate((h) => window.scrollTo(0, h), scrollHeight);
      const header = page.locator("header");
      await expect(header).toBeVisible();
      const top = await header.evaluate((el) => el.getBoundingClientRect().top);
      expect(Math.round(top)).toBe(0);
    });
  }
});
