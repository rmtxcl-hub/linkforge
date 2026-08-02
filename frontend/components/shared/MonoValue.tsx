import type { ReactNode } from "react";
import type { UsdcAmount } from "@/lib/state/runState";

// Geist Mono, non-shrinking value column — DESIGN.md reserves mono for
// technical/transaction data, and the responsive contract requires a
// dedicated non-shrinking column for monetary values.
export function MonoValue({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`shrink-0 font-mono text-data-mono text-on-surface ${className}`}>
      {children}
    </span>
  );
}

export function UsdcValue({ value, className = "" }: { value: UsdcAmount | null; className?: string }) {
  if (value === null) {
    return (
      <MonoValue className={`text-outline italic ${className}`}>
        Awaiting real backend result
      </MonoValue>
    );
  }
  return (
    <MonoValue className={className}>
      {value.amount} <span className="text-outline">{value.currency}</span>
    </MonoValue>
  );
}
