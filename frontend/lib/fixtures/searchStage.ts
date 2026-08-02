import type { RunState } from "@/lib/state/runState";
import { FIXTURE_RUN_ID, sharedGoal, sharedMandate, sharedWallet } from "./shared";

export const searchStageFixture: RunState = {
  runId: FIXTURE_RUN_ID,
  stage: "search",
  status: "running",
  goal: sharedGoal,
  mandate: sharedMandate,
  wallet: sharedWallet,
  topology: [
    { id: "source", label: "MacBook Air M3", kind: "source", state: "searching" },
    { id: "caldigit-ts4", label: "CalDigit TS4", kind: "candidate", state: "searching" },
    { id: "satechi-usb4", label: "Satechi USB4 Dock", kind: "candidate", state: "searching" },
  ],
  candidates: [
    {
      id: "caldigit-ts4",
      name: "CalDigit TS4",
      price: { amount: "399.99", currency: "USDC" },
      status: "inspecting",
    },
    {
      id: "satechi-usb4",
      name: "Satechi USB4 Dock",
      price: { amount: "249.00", currency: "USDC" },
      status: "inspecting",
    },
    {
      id: "anker-777",
      name: "Anker 777 Apex",
      price: { amount: "299.99", currency: "USDC" },
      status: "queued",
    },
  ],
  policyChecks: [],
  activityLog: [
    { timestamp: "14:02:11", level: "ok", message: "Node identified: Marketplace_01" },
    { timestamp: "14:02:13", level: "info", message: "Filtering: 2x 4K60 + M3 Silicon" },
    { timestamp: "14:02:15", level: "ok", message: "CalDigit TS4 specs extracted" },
    { timestamp: "14:02:18", level: "warn", message: "Belkin Pro priced at 429 USDC" },
    { timestamp: "14:02:22", level: "run", message: "Comparing I/O density: TS4 vs Satechi" },
    { timestamp: "14:02:25", level: "ok", message: "Fetching Anker technical whitepaper" },
    { timestamp: "14:02:28", level: "info", message: "Cross-referencing TB4 controllers" },
    { timestamp: "14:02:30", level: "run", message: "Verifying DSC support for M3" },
    { timestamp: "14:02:40", level: "ok", message: "Added candidate: Satechi USB4" },
  ],
};
