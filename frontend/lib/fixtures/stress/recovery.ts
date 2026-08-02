import type { RunState } from "@/lib/state/runState";
import { FIXTURE_RUN_ID, sharedGoal, sharedMandate, sharedWallet, TEST_ONLY_SIGNATURE_REFERENCE } from "../shared";

// Stress scenario: recovery_required. Exercises the single most
// safety-critical rendering rule in this app — a transaction reference
// being present must never read as verified/confirmed/paid/successful —
// and confirms New Run stays hidden and no retry/payment/approval action
// renders (hardening requirement B4, ties directly to A1/A2).
//
// totalPaid stays null. orderId/receiptId stay null. The signature is the
// same obvious TEST_ONLY marker used elsewhere — never a real-looking
// value — present specifically to prove its presence alone changes
// nothing about the "not confirmed" framing.
export const recoveryFixture: RunState = {
  runId: FIXTURE_RUN_ID,
  stage: "receipt",
  status: "recovery_required",
  goal: sharedGoal,
  mandate: sharedMandate,
  wallet: sharedWallet,
  topology: [
    { id: "source", label: "MacBook Air M3", kind: "source", state: "connected" },
    { id: "caldigit-ts4", label: "CalDigit TS4", kind: "candidate", state: "connected" },
  ],
  candidates: [
    {
      id: "caldigit-ts4",
      name: "CalDigit TS4",
      price: { amount: "342.50", currency: "USDC" },
      status: "compatible",
    },
  ],
  policyChecks: [
    { id: "compat", label: "Compatibility Engine", state: "passed" },
    { id: "budget", label: "Budget Mandate", state: "passed" },
    { id: "whitelist", label: "Allowed-item Whitelist", state: "passed" },
    { id: "idempotency", label: "Idempotency Lock", state: "passed" },
  ],
  bom: {
    items: [
      {
        id: "caldigit-ts4",
        name: "CalDigit TS4 Dock",
        partId: "TS4-US-AMZ",
        price: { amount: "342.50", currency: "USDC" },
      },
    ],
    fees: [{ label: "Network Fee", value: { amount: "0.12", currency: "USDC" } }],
    total: { amount: "342.62", currency: "USDC" },
  },
  receipt: {
    orderId: null,
    receiptId: null,
    totalPaid: null,
    solanaSignature: TEST_ONLY_SIGNATURE_REFERENCE,
  },
  activityLog: [
    { timestamp: "14:03:15", level: "run", message: "Payment broadcast — confirmation pending" },
    { timestamp: "14:03:41", level: "warn", message: "Confirmation timeout — manual review required" },
  ],
};
