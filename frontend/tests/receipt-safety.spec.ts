import { test, expect } from "@playwright/test";
import { stageUrl, scenarioUrl, AWAITING_TEXT, PAYMENT_SUCCESS_WORDS, FAKE_ID_PATTERN } from "./helpers";

// Required test #6: receipt safety.
test("default receipt has exactly four 'Awaiting real backend result' values, no fake identifiers", async ({
  page,
}) => {
  await page.goto(stageUrl("receipt"));
  await expect(page.getByText(AWAITING_TEXT)).toHaveCount(4);

  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toMatch(FAKE_ID_PATTERN);
});

test("a present transaction reference alone never renders success language", async ({ page }) => {
  // recovery scenario is the one place a signature-shaped reference is
  // present while payment is explicitly NOT confirmed (totalPaid stays
  // null) — the exact case this test exists to guard.
  await page.goto(scenarioUrl("recovery", "receipt"));

  await expect(page.getByText(/TEST_ONLY_NOT_A_SOLANA_SIGNATURE/)).toHaveCount(0); // truncated on screen
  await expect(page.getByText(/Reference only — not a confirmation of settlement/)).toBeVisible();

  const bodyText = await page.locator("body").innerText();
  for (const word of PAYMENT_SUCCESS_WORDS) {
    expect(bodyText.toLowerCase()).not.toContain(word.toLowerCase());
  }
  // totalPaid must still read as unresolved, not a fabricated amount.
  await expect(page.getByText(AWAITING_TEXT).first()).toBeVisible();
});
