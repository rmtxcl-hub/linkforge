import { test, expect } from "@playwright/test";
import { scenarioUrl, FORBIDDEN_ACTION_WORDS } from "./helpers";

// Required test #8: stress scenarios, at every viewport (each Playwright
// project = one required viewport, applied automatically to every test
// in this file).

test.describe("long-content", () => {
  for (const stage of ["validate", "receipt"] as const) {
    test(`no clipping or page overflow — stage=${stage}`, async ({ page }) => {
      await page.goto(scenarioUrl("long-content", stage));
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    });
  }
});

test.describe("empty", () => {
  test("candidate empty message is visible — stage=search", async ({ page }) => {
    await page.goto(scenarioUrl("empty", "search"));
    await expect(page.getByText("No candidates available yet.")).toBeVisible();
  });

  test("candidate + policy empty messages are visible — stage=validate", async ({ page }) => {
    await page.goto(scenarioUrl("empty", "validate"));
    await expect(page.getByText("No candidates available yet.")).toBeVisible();
    await expect(page.getByText("No policy checks available yet.")).toBeVisible();
  });

  test("policy + BOM empty messages are visible — stage=purchase", async ({ page }) => {
    await page.goto(scenarioUrl("empty", "purchase"));
    await expect(page.getByText("No policy checks available yet.")).toBeVisible();
    await expect(page.getByText("BOM not available yet.")).toBeVisible();
  });
});

test.describe("many", () => {
  test("20 candidates remain reachable via the rail, no page overflow", async ({ page }) => {
    await page.goto(scenarioUrl("many", "search"));
    await expect(page.getByText("20 candidates")).toBeVisible();

    const { railOverflow, pageOverflow } = await page.evaluate(() => {
      const rail = document.querySelector('[role="region"][aria-label*="Candidate list"]');
      return {
        railOverflow: rail ? rail.scrollWidth > rail.clientWidth : false,
        pageOverflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    expect(railOverflow).toBe(true);
    expect(pageOverflow).toBe(false);
  });

  test("100 activity-log entries remain reachable via internal scroll", async ({ page }) => {
    await page.goto(scenarioUrl("many", "search"));
    await page.getByText("Activity details").click();
    const entries = page.getByText(/Stress-test log entry \d+ of 100\./);
    await expect(entries.first()).toBeVisible();

    const { scrollHeight, clientHeight, pageOverflow } = await page.evaluate(() => {
      const panel = [...document.querySelectorAll("div")].find(
        (el) => getComputedStyle(el).overflowY === "auto" && el.textContent?.includes("Stress-test log entry")
      );
      return {
        scrollHeight: panel?.scrollHeight ?? 0,
        clientHeight: panel?.clientHeight ?? 0,
        pageOverflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    expect(scrollHeight).toBeGreaterThan(clientHeight);
    expect(pageOverflow).toBe(false);
  });
});

test.describe("recovery", () => {
  test("exposes no unsafe action", async ({ page }) => {
    await page.goto(scenarioUrl("recovery", "receipt"));
    for (const word of FORBIDDEN_ACTION_WORDS) {
      await expect(page.getByRole("button", { name: new RegExp(word, "i") })).toHaveCount(0);
      await expect(page.getByRole("link", { name: new RegExp(word, "i") })).toHaveCount(0);
    }
    await expect(page.getByRole("link", { name: "New Run" })).toHaveCount(0);
  });
});
