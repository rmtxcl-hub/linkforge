import type { RunState } from "@/lib/state/runState";
import { FIXTURE_RUN_ID, sharedGoal, sharedMandate, sharedWallet, TEST_ONLY_SIGNATURE_REFERENCE } from "../shared";

// Stress scenario: unusually long real-world-shaped content, to catch
// clipping/overflow that short fixture strings (product names ~15 chars,
// prices ~$400) never exercise. Reachable only through the guarded
// /run/design-fixture route via ?scenario=long-content (hardening
// requirement B1). No fake order id, receipt id, wallet balance, or
// real-looking signature — the transaction reference is the same obvious
// TEST_ONLY marker used everywhere in this file.

const LONG_PRODUCT_NAME = (
  "CalDigit TS4 Thunderbolt 4 Professional Docking Station with Dual 4K60 DisplayPort Output " +
  "Gigabit Ethernet USB-C Power Delivery and SD Card Reader Bundle Edition "
).slice(0, 200);

const LONG_REJECTION_REASON = (
  "This dock cannot reliably drive both external displays at 4K60 because the shared USB-C " +
  "tunnel does not have sufficient aggregate bandwidth for two simultaneous DisplayPort 1.4 " +
  "streams once Thunderbolt peripheral traffic, Gigabit Ethernet passthrough, and USB 3.2 " +
  "storage devices are also attached to the same controller, which causes intermittent frame " +
  "drops and periodic signal renegotiation under sustained load during real-world use. "
).slice(0, 500);

const LONG_EVIDENCE_VALUE = (
  "Bandwidth allocation trace: TB4 lane 0 = 22.8Gbps DisplayPort A, TB4 lane 1 = 22.8Gbps " +
  "DisplayPort B, shared USB-C tunnel ceiling 40Gbps, measured sustained throughput 38.6Gbps " +
  "under combined load, headroom insufficient for HDCP 2.2 renegotiation window. "
).slice(0, 320);

export const longContentFixture: RunState = {
  runId: FIXTURE_RUN_ID,
  stage: "validate",
  status: "running",
  goal: sharedGoal,
  mandate: sharedMandate,
  wallet: sharedWallet,
  topology: [
    {
      id: "source",
      label: "MacBook Air M3 (14-inch, Space Black, 16GB Unified Memory Configuration)",
      kind: "source",
      state: "connected",
    },
    { id: "caldigit-ts4", label: LONG_PRODUCT_NAME, kind: "candidate", state: "rejected" },
  ],
  candidates: [
    {
      id: "caldigit-ts4",
      name: LONG_PRODUCT_NAME,
      price: { amount: "1234567.89", currency: "USDC" },
      status: "rejected",
      rejectionReason: LONG_REJECTION_REASON,
      technicalEvidence: {
        "Bandwidth trace": LONG_EVIDENCE_VALUE,
        Controller: "VL817 Gen1",
      },
    },
  ],
  policyChecks: [
    { id: "compat", label: "Compatibility Engine", state: "failed" },
    { id: "budget", label: "Budget Mandate", state: "pending" },
  ],
  bom: {
    items: [
      {
        id: "caldigit-ts4",
        name: LONG_PRODUCT_NAME,
        partId: "TS4-US-AMZ-STRESS-TEST-FIXTURE-LONG-PART-IDENTIFIER",
        price: { amount: "1234567.89", currency: "USDC" },
      },
    ],
    fees: [{ label: "Network Fee", value: { amount: "9999.99", currency: "USDC" } }],
    total: { amount: "1244567.88", currency: "USDC" },
  },
  receipt: {
    orderId: null,
    receiptId: null,
    totalPaid: null,
    solanaSignature: TEST_ONLY_SIGNATURE_REFERENCE,
  },
  activityLog: [
    {
      timestamp: "14:02:11",
      level: "warn",
      message:
        "Extended diagnostic trace: cross-referencing TB4 controller firmware revision against known bandwidth-limited chipsets, comparing against the full compatibility matrix for dual 4K60 DisplayPort output over a shared USB-C tunnel under simultaneous Ethernet and storage load.",
    },
  ],
};
