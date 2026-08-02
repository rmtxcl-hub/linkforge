import type { GoalState, SpendingMandate } from "@/lib/state/runState";
import { UsdcValue } from "@/components/shared/MonoValue";

export function GoalComposer({
  goal,
  mandate,
}: {
  goal: GoalState;
  mandate: SpendingMandate;
}) {
  return (
    <section className="mx-auto flex w-full max-w-5xl min-w-0 flex-col gap-lg">
      <div className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest p-lg">
        <p className="text-body-lg leading-relaxed break-words text-on-background">
          {goal.rawObjective}
        </p>
      </div>
      <div className="grid w-full min-w-0 grid-cols-1 gap-gutter md:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-xs rounded-xl border border-outline-variant bg-surface-container-low p-md">
          <span className="text-label-caps uppercase tracking-widest text-outline">
            Source Device
          </span>
          <span className="truncate text-body-md font-medium text-on-background">
            {goal.sourceDevice ?? "—"}
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-xs rounded-xl border border-outline-variant bg-surface-container-low p-md">
          <span className="text-label-caps uppercase tracking-widest text-outline">
            Requirement
          </span>
          <span className="text-body-sm text-on-background">
            {goal.requirementSummary ?? "—"}
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-xs rounded-xl border border-outline-variant bg-surface-container-low p-md">
          <span className="text-label-caps uppercase tracking-widest text-outline">
            Spending Mandate
          </span>
          <UsdcValue value={mandate.maxSpend} className="font-bold text-secondary" />
        </div>
      </div>
    </section>
  );
}
