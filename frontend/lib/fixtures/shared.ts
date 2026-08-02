import type { GoalState, SpendingMandate, WalletBalance } from "@/lib/state/runState";

// Shared across all five stage fixtures so they read as one continuous demo
// run (per the "one backend-driven flow, not five tabs" contract) rather
// than five unrelated screens. Content is illustrative fixture data only —
// not a backend schema (plan §1 / §7).

export const FIXTURE_RUN_ID = "design-fixture";

export const sharedGoal: GoalState = {
  rawObjective:
    "Connect 2x 4K60 monitors, webcam, and mic to my MacBook Air M3. Allowed components: dock, cable, adapter, charger.",
  sourceDevice: "MacBook Air M3",
  requirementSummary: "2x 4K60, Webcam, Mic",
};

export const sharedMandate: SpendingMandate = {
  maxSpend: { amount: "400.00", currency: "USDC" },
  allowedCategories: ["dock", "cable", "adapter", "charger"],
  autonomousMode: true,
};

// Never fabricated: no custody backend exists yet in Phase 1.
export const sharedWallet: WalletBalance = {
  available: null,
};

// Test-only transaction reference for stress/recovery fixtures (hardening
// pass, requirement A2/B4). Deliberately NOT valid Base58 (contains
// underscores, which are outside the Base58 alphabet) and carries an
// unmistakable marker so it can never be mistaken for a real signature —
// used only to prove the UI never renders verified/confirmed/paid/
// successful language purely because *some* reference string is present.
const TEST_ONLY_SIGNATURE_MARKER = "TEST_ONLY_NOT_A_SOLANA_SIGNATURE";
export const TEST_ONLY_SIGNATURE_REFERENCE = (
  TEST_ONLY_SIGNATURE_MARKER + "_FIXTURE_DATA_DO_NOT_TREAT_AS_REAL_".repeat(3)
).slice(0, 88);
