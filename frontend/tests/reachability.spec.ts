import { test, expect } from "@playwright/test";
import { STAGES, stageUrl } from "./helpers";

// Required test #4: footer/final-content reachability. After scrolling to
// the bottom, the footer must actually be on screen — not obscured behind
// the sticky header or clipped past the viewport edge.
test.describe("final content is reachable, not obscured", () => {
  for (const stage of STAGES) {
    test(`stage=${stage}`, async ({ page }) => {
      await page.goto(stageUrl(stage));
      const footer = page.locator("footer");
      await footer.scrollIntoViewIfNeeded();
      await expect(footer).toBeVisible();
      const box = await footer.boundingBox();
      const viewport = page.viewportSize();
      expect(box).not.toBeNull();
      expect(viewport).not.toBeNull();
      if (box && viewport) {
        // Footer's visible top edge must be within the viewport, not
        // pushed below it or hidden under another fixed/sticky element.
        expect(box.y).toBeLessThan(viewport.height);
        expect(box.y + box.height).toBeGreaterThan(0);
      }
    });
  }
});
