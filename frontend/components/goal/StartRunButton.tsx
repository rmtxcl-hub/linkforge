import Link from "next/link";
import type { RunState } from "@/lib/state/runState";
import { canStartRun } from "@/lib/state/runState";

// The single user-triggered run action (DESIGN.md "LinkForge Flow Contract").
// Renders only from status === 'idle'; once a run is underway no
// Confirm/Approve/Checkout/Purchase control is ever rendered anywhere in the
// tree (see PolicyChecklist / BomTable / ReceiptCard — none render a manual
// action button).
//
// Phase 1 has no backend to start a real run against, so this advances the
// fixture viewer to the next stage snapshot (?stage=search) rather than
// calling an API — an honest fixture-mode behavior, not a simulated success.
export function StartRunButton({ runState }: { runState: RunState }) {
  if (!canStartRun(runState.status)) {
    return null;
  }

  return (
    <div className="flex w-full justify-center py-md">
      <Link
        href={`/run/${runState.runId}?stage=search`}
        className="flex items-center gap-md rounded-full bg-primary px-2xl py-md text-headline-md font-bold text-on-primary shadow-xl transition-opacity hover:opacity-90"
      >
        Start Autonomous Run
      </Link>
    </div>
  );
}
