import type { Candidate } from "@/lib/state/runState";
import { CandidateCard } from "./CandidateCard";

// Horizontal-scroll rail. Only this inner container scrolls horizontally —
// the page itself never does (DESIGN.md Responsive Implementation Contract;
// plan §5 risk 6).
export function CandidateRail({ candidates }: { candidates: Candidate[] }) {
  return (
    <section className="flex w-full min-w-0 flex-col gap-sm">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-label-caps uppercase tracking-widest text-outline">Candidates</h2>
        {candidates.length > 0 && (
          <span className="font-mono text-xs text-outline">
            {candidates.length} {candidates.length === 1 ? "candidate" : "candidates"}
          </span>
        )}
      </div>
      {candidates.length === 0 ? (
        <p className="rounded-xl border border-outline-variant bg-surface-container-low p-md text-body-sm text-outline">
          No candidates available yet.
        </p>
      ) : (
        // role/aria-label name the scrollable region for screen readers;
        // tabIndex makes it directly focusable so keyboard-only users can
        // reach and arrow-scroll it without needing to tab through every
        // card's inner controls first (hardening requirement A6).
        <div
          role="region"
          aria-label="Candidate list, scrolls horizontally"
          tabIndex={0}
          className="flex gap-md overflow-x-auto pb-sm"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {candidates.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))}
        </div>
      )}
    </section>
  );
}
