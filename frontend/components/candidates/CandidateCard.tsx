import type { Candidate } from "@/lib/state/runState";
import { UsdcValue } from "@/components/shared/MonoValue";
import { CollapsibleEvidence } from "@/components/activity/CollapsibleEvidence";

const STATUS_STYLE: Record<Candidate["status"], string> = {
  queued: "border-outline-variant text-outline",
  inspecting: "border-primary/40 text-primary",
  compatible: "border-secondary/40 text-secondary",
  rejected: "border-tertiary-container/40 text-tertiary-container",
};

const STATUS_LABEL: Record<Candidate["status"], string> = {
  queued: "In queue",
  inspecting: "Inspecting",
  compatible: "Compatible",
  rejected: "Rejected",
};

export function CandidateCard({ candidate }: { candidate: Candidate }) {
  const evidenceEntries = candidate.technicalEvidence
    ? Object.entries(candidate.technicalEvidence)
    : [];

  return (
    <article
      className={`card-snap flex w-[280px] min-w-[280px] shrink-0 flex-col gap-md rounded-xl border bg-surface-container-low p-md ${
        candidate.status === "rejected" ? "border-tertiary-container/30" : "border-outline-variant"
      }`}
    >
      <div className="flex min-w-0 items-start justify-between gap-sm">
        <h3 className="min-w-0 truncate text-body-md font-bold text-on-surface">
          {candidate.name}
        </h3>
        <span
          className={`shrink-0 rounded-sm border px-sm py-[2px] text-[10px] font-medium uppercase tracking-wide ${STATUS_STYLE[candidate.status]}`}
        >
          {STATUS_LABEL[candidate.status]}
        </span>
      </div>

      {candidate.price && (
        <div className="flex items-center justify-between gap-sm">
          <span className="text-label-caps uppercase text-outline">Price</span>
          <UsdcValue value={candidate.price} />
        </div>
      )}

      {candidate.rejectionReason && (
        <p className="rounded-lg border border-tertiary-container/20 bg-tertiary-container/10 p-sm text-body-sm leading-relaxed break-words text-tertiary-container">
          {candidate.rejectionReason}
        </p>
      )}

      {evidenceEntries.length > 0 && (
        <CollapsibleEvidence label="Technical evidence">
          <dl className="flex flex-col gap-xs font-mono text-[11px]">
            {evidenceEntries.map(([key, value]) => (
              <div key={key} className="flex min-w-0 flex-wrap justify-between gap-sm">
                <dt className="shrink-0 text-outline">{key}</dt>
                <dd className="min-w-0 text-on-surface-variant [overflow-wrap:anywhere]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </CollapsibleEvidence>
      )}
    </article>
  );
}
