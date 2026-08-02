import type { RunState } from "@/lib/state/runState";
import { FIXTURE_RUN_ID, sharedGoal, sharedMandate, sharedWallet } from "../shared";

// Stress scenario: zero candidates, no BOM, no policy checks, no activity
// log — exercises the truthful empty-state messages added in the
// hardening pass rather than silent/inconsistent disappearance (hardening
// requirement B2).
export const emptyFixture: RunState = {
  runId: FIXTURE_RUN_ID,
  stage: "search",
  status: "running",
  goal: sharedGoal,
  mandate: sharedMandate,
  wallet: sharedWallet,
  topology: [{ id: "source", label: "MacBook Air M3", kind: "source", state: "searching" }],
  candidates: [],
  policyChecks: [],
  bom: undefined,
  activityLog: [],
};
