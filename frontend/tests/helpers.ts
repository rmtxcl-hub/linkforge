// Shared constants for the Playwright suite. Not a test file itself
// (Playwright only picks up *.spec.ts / *.test.ts by default).

export const STAGES = ["goal", "search", "validate", "purchase", "receipt"] as const;
export type Stage = (typeof STAGES)[number];

export const SCENARIOS = ["long-content", "empty", "many", "recovery"] as const;
export type Scenario = (typeof SCENARIOS)[number];

export const FIXTURE_RUN_PATH = "/run/design-fixture";

export function stageUrl(stage: Stage) {
  return `${FIXTURE_RUN_PATH}?stage=${stage}`;
}

export function scenarioUrl(scenario: Scenario, stage?: Stage) {
  return `${FIXTURE_RUN_PATH}?scenario=${scenario}${stage ? `&stage=${stage}` : ""}`;
}

// Action words that must never render as a button/link label anywhere in
// this app, on any stage or scenario (hardening requirement A1 / C7).
export const FORBIDDEN_ACTION_WORDS = ["Confirm", "Approve", "Checkout", "Purchase", "Retry"];

// Payment-success-implying words that must never accompany a bare
// transaction reference (hardening requirement A2 / C6). Checked
// contextually in receipt-safety.spec.ts, not as a blanket page-text ban
// (e.g. "Compatibility Engine ... Passed" is a legitimate, unrelated use
// of pass/fail language elsewhere on the page).
export const PAYMENT_SUCCESS_WORDS = ["verified", "confirmed", "successful", "completed payment"];

// Shapes real backend identifiers might take — must never appear unless
// they're the obvious TEST_ONLY fixture marker.
export const FAKE_ID_PATTERN = /\bLF-\d|\bRCPT-|0x[0-9a-f]{4}\.\.\.|(?<!TEST_ONLY_NOT_A_SOLANA_SIGNATURE_)\b4kKL|\b5wN9/i;

export const AWAITING_TEXT = "Awaiting real backend result";
