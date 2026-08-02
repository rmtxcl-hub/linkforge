import type { RunState } from "@/lib/state/runState";
import { GoalComposer } from "@/components/goal/GoalComposer";
import { StartRunButton } from "@/components/goal/StartRunButton";
import { TopologyPanel } from "@/components/topology/TopologyPanel";
import { CandidateRail } from "@/components/candidates/CandidateRail";
import { ActivityLogPanel } from "@/components/activity/ActivityLogPanel";
import { PolicyChecklist } from "@/components/purchase/PolicyChecklist";
import { BomTable } from "@/components/purchase/BomTable";
import { ReceiptCard } from "@/components/receipt/ReceiptCard";

// Dispatches on RunState.stage — one continuous page's worth of sections,
// not five separate pages (DESIGN.md "LinkForge Flow Contract"). >=1280px
// uses a flexible primary region + a ~400px secondary region, collapsing to
// one column below that, per the Responsive Implementation Contract.
export function RunStageView({ runState }: { runState: RunState }) {
  if (runState.stage === "goal") {
    return (
      <div className="flex w-full min-w-0 flex-col gap-lg">
        <GoalComposer goal={runState.goal} mandate={runState.mandate} />
        <TopologyPanel nodes={runState.topology} />
        <StartRunButton runState={runState} />
      </div>
    );
  }

  if (runState.stage === "receipt") {
    return (
      <div className="grid w-full min-w-0 grid-cols-1 gap-gutter lg:grid-cols-[1fr_400px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-lg">
          <TopologyPanel nodes={runState.topology} />
          {runState.bom && <BomTable bom={runState.bom} />}
        </div>
        <div className="flex min-w-0 flex-col gap-lg">
          {runState.receipt && <ReceiptCard receipt={runState.receipt} />}
        </div>
      </div>
    );
  }

  if (runState.stage === "purchase") {
    return (
      <div className="grid w-full min-w-0 grid-cols-1 gap-gutter lg:grid-cols-[1fr_400px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-lg">
          <TopologyPanel nodes={runState.topology} />
          <PolicyChecklist checks={runState.policyChecks} />
          <ActivityLogPanel entries={runState.activityLog} />
        </div>
        <div className="flex min-w-0 flex-col gap-lg">
          {runState.bom && <BomTable bom={runState.bom} />}
        </div>
      </div>
    );
  }

  // search | validate
  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-gutter lg:grid-cols-[1fr_400px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-lg">
        <TopologyPanel nodes={runState.topology} />
        <CandidateRail candidates={runState.candidates} />
      </div>
      <div className="flex min-w-0 flex-col gap-lg">
        {runState.stage === "validate" && <PolicyChecklist checks={runState.policyChecks} />}
        <ActivityLogPanel entries={runState.activityLog} />
      </div>
    </div>
  );
}
