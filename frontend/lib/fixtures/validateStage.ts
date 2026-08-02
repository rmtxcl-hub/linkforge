import type { RunState } from "@/lib/state/runState";
import { FIXTURE_RUN_ID, sharedGoal, sharedMandate, sharedWallet } from "./shared";

export const validateStageFixture: RunState = {
  runId: FIXTURE_RUN_ID,
  stage: "validate",
  status: "running",
  goal: sharedGoal,
  mandate: sharedMandate,
  wallet: sharedWallet,
  topology: [
    { id: "source", label: "MacBook Air M3", kind: "source", state: "connected" },
    { id: "caldigit-ts4", label: "CalDigit TS4", kind: "candidate", state: "connected" },
    { id: "satechi-usb4", label: "Satechi USB4 Dock", kind: "candidate", state: "rejected" },
    { id: "display-a", label: "Display A (4K60)", kind: "display", state: "connected" },
    { id: "display-b", label: "Display B (4K60)", kind: "display", state: "connected" },
  ],
  candidates: [
    {
      id: "caldigit-ts4",
      name: "CalDigit TS4",
      price: { amount: "342.50", currency: "USDC" },
      status: "compatible",
      technicalEvidence: {
        "Validation ID": "0xCF4...92A",
        Protocol: "TB4 v2.1",
        Bandwidth: "STABLE",
        Power: "98W Negotiated",
      },
    },
    {
      id: "satechi-usb4",
      name: "Satechi USB4 Dock",
      status: "rejected",
      rejectionReason: "This dock cannot reliably drive both external displays at 4K60.",
      technicalEvidence: {
        "Frame Droppage": "12%",
        Controller: "VL817 Gen1",
        "Thermal Trip": "84°C",
        "Signal Integrity": "0.62",
      },
    },
  ],
  policyChecks: [
    { id: "compat", label: "Compatibility Engine", state: "passed" },
    { id: "budget", label: "Budget Mandate", state: "pending" },
    { id: "whitelist", label: "Allowed-item Whitelist", state: "pending" },
    { id: "idempotency", label: "Idempotency Lock", state: "pending" },
  ],
  activityLog: [
    { timestamp: "14:02:11", level: "info", message: "Initializing symbolic solver" },
    {
      timestamp: "14:02:12",
      level: "info",
      message: "Mapping topology: source=MBA_M3, target=DUAL_4K_60HZ",
    },
    {
      timestamp: "14:02:13",
      level: "ok",
      message: "Candidate 1: CalDigit TS4 — compatibility confirmed",
    },
    {
      timestamp: "14:02:14",
      level: "warn",
      message: "Candidate 2: Satechi USB4 — bandwidth overflow detected",
    },
    { timestamp: "14:02:15", level: "info", message: "Cross-referencing power delivery specs" },
    { timestamp: "14:02:16", level: "info", message: "Verifying HDCP 2.2 handshake" },
  ],
};
