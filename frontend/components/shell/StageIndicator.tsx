import type { RunStage } from "@/lib/state/runState";
import { runStageOrder } from "@/lib/fixtures";

const STAGE_LABEL: Record<RunStage, string> = {
  goal: "Goal",
  search: "Search",
  validate: "Validate",
  purchase: "Purchase",
  receipt: "Receipt",
};

// Passive progress indicator only — Goal/Search/Validate/Purchase/Receipt are
// backend-driven states of one page, not clickable tabs, so none of this is
// interactive (DESIGN.md "LinkForge Flow Contract").
export function StageIndicator({ currentStage }: { currentStage: RunStage }) {
  const currentIndex = runStageOrder.indexOf(currentStage);

  return (
    <ol className="flex min-w-0 items-center gap-sm overflow-x-auto whitespace-nowrap">
      {runStageOrder.map((stage, index) => {
        const isComplete = index < currentIndex;
        const isCurrent = index === currentIndex;
        return (
          <li key={stage} className="flex shrink-0 items-center gap-sm">
            {index > 0 && <span className="h-px w-8 shrink-0 bg-outline-variant" aria-hidden />}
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
                      : "text-outline/60"
                }`}
              >
                {STAGE_LABEL[stage]}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
