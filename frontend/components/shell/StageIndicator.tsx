import type { RunStage } from "@/lib/state/runState";
import { runStageOrder } from "@/lib/fixtures";

export const STAGE_LABEL: Record<RunStage, string> = {
  goal: "Goal",
  search: "Search",
  validate: "Validate",
  purchase: "Purchase",
  receipt: "Receipt",
};

// Passive progress indicator only — Goal/Search/Validate/Purchase/Receipt are
// backend-driven states of one page, not clickable tabs, so none of this is
// interactive (DESIGN.md "LinkForge Flow Contract"). The scroll/region/
// tabIndex responsibility lives on the wrapper <div>, not the <ol> itself —
// putting role="region" directly on the <ol> overrides its implicit list
// role and breaks the <li> children's listitem semantics (caught by axe's
// `listitem` rule on the first attempt at this fix).
export function StageIndicator({ currentStage }: { currentStage: RunStage }) {
  const currentIndex = runStageOrder.indexOf(currentStage);

  return (
    <div
      role="region"
      aria-label="Run stage progress"
      tabIndex={0}
      className="min-w-0 overflow-x-auto"
    >
      <ol className="flex items-center gap-sm whitespace-nowrap">
        {runStageOrder.map((stage, index) => {
          const isComplete = index < currentIndex;
          const isCurrent = index === currentIndex;
          return (
            <li key={stage} className="flex shrink-0 items-center gap-sm">
              {index > 0 && (
                <span className="h-px w-8 shrink-0 bg-outline-variant" aria-hidden />
              )}
              <span className="flex items-center gap-xs">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    isComplete || isCurrent ? "bg-secondary" : "bg-outline/30"
                  }`}
                  aria-hidden
                />
                <span
                  className={`text-label-caps font-mono uppercase tracking-widest ${
                    isCurrent
                      ? "font-bold text-secondary"
                      : isComplete
                        ? "text-secondary/70"
                        : "text-outline"
                  }`}
                >
                  {STAGE_LABEL[stage]}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
