import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { STAGES, stageUrl, scenarioUrl } from "./helpers";

// Required test #9: accessibility baseline. Only serious/critical
// violations fail the build — per the hardening spec, this pass does not
// chase minor/moderate axe warnings with broad visual changes.
async function assertNoSeriousViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical"
  );
  expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
}

test.describe("axe: no serious/critical violations — normal stages", () => {
  for (const stage of STAGES) {
    test(`stage=${stage}`, async ({ page }) => {
      await page.goto(stageUrl(stage));
      await assertNoSeriousViolations(page);
    });
  }
});

test.describe("axe: no serious/critical violations — recovery and empty scenarios", () => {
  test("recovery", async ({ page }) => {
    await page.goto(scenarioUrl("recovery", "receipt"));
    await assertNoSeriousViolations(page);
  });

  test("empty", async ({ page }) => {
    await page.goto(scenarioUrl("empty", "validate"));
    await assertNoSeriousViolations(page);
  });
});

test.describe("keyboard focus", () => {
  test("Start Autonomous Run is reachable and visibly focused", async ({ page }) => {
    await page.goto(stageUrl("goal"));
    const startLink = page.getByRole("link", { name: "Start Autonomous Run" });
    await startLink.focus();
    await expect(startLink).toBeFocused();

    const outlineStyle = await startLink.evaluate(
      (el) => getComputedStyle(el).outlineStyle
    );
    expect(outlineStyle).not.toBe("none");
  });

  test("disclosure summary is reachable and visibly focused", async ({ page }) => {
    await page.goto(stageUrl("search"));
    // The label is an inner <span>; the focusable element is the <summary>
    // itself — target that, not the text node's nearest element.
    const summary = page.locator("summary", { hasText: "Activity details" });
    await summary.focus();
    await expect(summary).toBeFocused();

    const outlineStyle = await summary.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outlineStyle).not.toBe("none");
  });

  test("copy-value control is reachable and visibly focused", async ({ page }) => {
    await page.goto(scenarioUrl("recovery", "receipt"));
    const copyButton = page.getByRole("button", { name: /copy solana signature/i });
    await copyButton.focus();
    await expect(copyButton).toBeFocused();

    const outlineStyle = await copyButton.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outlineStyle).not.toBe("none");
  });
});
