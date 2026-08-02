import { test, expect } from "@playwright/test";
import { stageUrl } from "./helpers";

// Required test #5: candidate-rail isolation. The rail MAY scroll
// internally when it overflows, but the page itself must never widen
// regardless. The base "search" fixture only has 3 candidates, so at wide
// viewports it doesn't actually overflow (confirmed during the original
// Kill Test) — the guaranteed-overflow case is covered separately by the
// "many" (20-candidate) stress scenario in stress.spec.ts. This test
// checks the invariant that holds unconditionally: no page-level
// overflow, and keyboard reachability.
test("candidate rail never widens the page, and is keyboard-reachable", async ({ page }) => {
  await page.goto(stageUrl("search"));

  const rail = page.getByRole("region", { name: /candidate list/i });
  await expect(rail).toBeVisible();

  const { pageScrollWidth, pageInnerWidth } = await page.evaluate(() => ({
    pageScrollWidth: document.documentElement.scrollWidth,
    pageInnerWidth: window.innerWidth,
  }));
  expect(pageScrollWidth).toBeLessThanOrEqual(pageInnerWidth);

  // Keyboard reachability: the region itself is directly focusable
  // (tabIndex=0), independent of tabbing through every card's contents.
  await rail.focus();
  await expect(rail).toBeFocused();
});
