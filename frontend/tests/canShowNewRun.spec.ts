import { test, expect } from "@playwright/test";
import { canShowNewRun, type RunStatus } from "../lib/state/runState";

// Required regression test for hardening requirement A1. This is a pure
// logic test (no browser/page needed) — it exhaustively covers all six
// RunStatus values, including `pending` and `failed`, which no fixture in
// this repo currently renders end-to-end (none of the base or stress
// fixtures use those two statuses). The page-level check in
// action-gating.spec.ts covers every status that IS reachable through a
// real fixture; this test is what makes the coverage exhaustive over the
// full enum without inventing fixtures beyond the four scenarios the
// hardening spec asked for.
test.describe("canShowNewRun", () => {
  const expected: Record<RunStatus, boolean> = {
    idle: true,
    completed: true,
    pending: false,
    running: false,
    failed: false,
    recovery_required: false,
  };

  for (const [status, allowed] of Object.entries(expected) as [RunStatus, boolean][]) {
    test(`${status} -> ${allowed}`, () => {
      expect(canShowNewRun(status)).toBe(allowed);
    });
  }
});
