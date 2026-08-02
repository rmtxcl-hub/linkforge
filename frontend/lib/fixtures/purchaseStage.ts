import type { RunState } from "@/lib/state/runState";
import { FIXTURE_RUN_ID, sharedGoal, sharedMandate, sharedWallet } from "./shared";

export const purchaseStageFixture: RunState = {
  runId: FIXTURE_RUN_ID,
  stage: "purchase",
  status: "running",
  goal: sharedGoal,
  mandate: sharedMandate,
  wallet: sharedWallet,
  topology: [
    { id: "source", label: "MacBook Air M3", kind: "source", state: "connected" },
    { id: "caldigit-ts4", label: "CalDigit TS4", kind: "candidate", state: "connected" },
    { id: "display-a", label: "Display A (4K60)", kind: "display", state: "connected" },
    { id: "display-b", label: "Display B (4K60)", kind: "display", state: "connected" },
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
      {
        id: "tb4-cable",
        name: "Thunderbolt 4 Cable (2m)",
        partId: "CBL-TB4-2M",
        price: { amount: "32.00", currency: "USDC" },
      },
    ],
    fees: [
      { label: "Network Fee", value: { amount: "0.12", currency: "USDC" } },
      { label: "Protocol Fee", value: { amount: "0.00", currency: "USDC" } },
    ],
    total: { amount: "374.62", currency: "USDC" },
  },
  activityLog: [
    { timestamp: "14:03:02", level: "ok", message: "Compatibility engine: passed" },
    { timestamp: "14:03:06", level: "ok", message: "Budget mandate: verified" },
    { timestamp: "14:03:09", level: "ok", message: "Allowed-item whitelist: verified" },
    { timestamp: "14:03:12", level: "ok", message: "Idempotency lock: secured" },
    { timestamp: "14:03:15", level: "run", message: "Broadcasting to Solana mainnet" },
  ],
};
