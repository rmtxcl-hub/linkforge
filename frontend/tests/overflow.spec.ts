import { test, expect } from "@playwright/test";
import { STAGES, stageUrl } from "./helpers";

// Required test #2: horizontal-overflow regression. Runs once per stage
// per Playwright project (each project = one of the five required
// viewports), so this exercises the full stage×viewport matrix.
test.describe("no page-level horizontal overflow", () => {
  for (const stage of STAGES) {
    test(`stage=${stage}`, async ({ page }) => {
      await page.goto(stageUrl(stage));
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    });
  }
});
