import type { ActivityLogEntry } from "@/lib/state/runState";
import { CollapsibleEvidence } from "./CollapsibleEvidence";

const LEVEL_COLOR: Record<ActivityLogEntry["level"], string> = {
  info: "text-primary",
  ok: "text-secondary",
  run: "text-secondary",
  warn: "text-tertiary-container",
  error: "text-tertiary-container",
};

export function ActivityLogPanel({ entries }: { entries: ActivityLogEntry[] }) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <CollapsibleEvidence label="Activity details">
      <div className="flex max-h-64 flex-col gap-xs overflow-y-auto font-mono text-[11px] leading-relaxed">
        {entries.map((entry, index) => (
          <div key={index} className="flex min-w-0 gap-sm break-words whitespace-normal">
            <span className="shrink-0 text-outline">{entry.timestamp}</span>
            <span className={`shrink-0 uppercase ${LEVEL_COLOR[entry.level]}`}>
              [{entry.level}]
            </span>
            <span className="min-w-0 text-on-surface-variant">{entry.message}</span>
          </div>
        ))}
      </div>
    </CollapsibleEvidence>
  );
}
