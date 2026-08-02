import type { Candidate } from "@/lib/state/runState";
import { CandidateCard } from "./CandidateCard";

// Horizontal-scroll rail. Only this inner container scrolls horizontally —
// the page itself never does (DESIGN.md Responsive Implementation Contract;
// plan §5 risk 6).
export function CandidateRail({ candidates }: { candidates: Candidate[] }) {
  if (candidates.length === 0) {
    return null;
  }

  return (
    <section className="flex w-full min-w-0 flex-col gap-sm">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-label-caps uppercase tracking-widest text-outline">Candidates</h2>
        <span className="font-mono text-xs text-outline">
          {candidates.length} {candidates.length === 1 ? "candidate" : "candidates"}
        </span>
      </div>
      <div
        className="flex gap-md overflow-x-auto pb-sm"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {candidates.map((candidate) => (
          <CandidateCard key={candidate.id} candidate={candidate} />
        ))}
      </div>
    </section>
  );
}
