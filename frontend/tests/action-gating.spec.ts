import { test, expect } from "@playwright/test";
import { STAGES, SCENARIOS, stageUrl, scenarioUrl, FORBIDDEN_ACTION_WORDS } from "./helpers";
import { canShowNewRun } from "../lib/state/runState";
import { stageFixtures } from "../lib/fixtures";
import { stressFixtures } from "../lib/fixtures/stress";

// Required test #7: action gating, across every stage and every scenario.
// Expected New Run visibility is computed from the same fixture data and
// the same canShowNewRun function the app itself uses — not hardcoded —
// so this can't silently drift from what TopNav actually does.

async function assertNoForbiddenActions(page: import("@playwright/test").Page) {
  for (const word of FORBIDDEN_ACTION_WORDS) {
    await expect(
      page.getByRole("button", { name: new RegExp(word, "i") })
    ).toHaveCount(0);
    await expect(page.getByRole("link", { name: new RegExp(word, "i") })).toHaveCount(0);
  }
}

test.describe("no forbidden action buttons, correct New Run gating — base stages", () => {
  for (const stage of STAGES) {
    test(`stage=${stage}`, async ({ page }) => {
      await page.goto(stageUrl(stage));
      await assertNoForbiddenActions(page);

      const expectedNewRun = canShowNewRun(stageFixtures[stage].status);
      await expect(page.getByRole("link", { name: "New Run" })).toHaveCount(
        expectedNewRun ? 1 : 0
      );
    });
  }
});

test.describe("no forbidden action buttons, correct New Run gating — stress scenarios", () => {
  for (const scenario of SCENARIOS) {
    test(`scenario=${scenario}`, async ({ page }) => {
      await page.goto(scenarioUrl(scenario));
      await assertNoForbiddenActions(page);

      const expectedNewRun = canShowNewRun(stressFixtures[scenario].status);
      await expect(page.getByRole("link", { name: "New Run" })).toHaveCount(
        expectedNewRun ? 1 : 0
      );
    });
  }
});
