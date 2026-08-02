import type { ReceiptState } from "@/lib/state/runState";
import { CopyableValue } from "@/components/shared/CopyableValue";
import { UsdcValue } from "@/components/shared/MonoValue";

function AwaitingResult() {
  return <span className="font-mono text-data-mono text-outline italic">Awaiting real backend result</span>;
}

function truncateId(value: string): string {
  return value.length > 14 ? `${value.slice(0, 6)}...${value.slice(-4)}` : value;
}

// Every field here is nullable and, when null, renders literally as
// "Awaiting real backend result" — this component never fabricates an order
// ID, receipt ID, total paid, or transaction signature (plan §3.1 / §6 step 5).
export function ReceiptCard({ receipt }: { receipt: ReceiptState }) {
  return (
    <section className="flex w-full min-w-0 flex-col gap-lg rounded-xl border border-outline-variant bg-surface-container-low p-lg">
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-label-caps uppercase tracking-widest text-outline">Order ID</span>
        {receipt.orderId ? (
          <CopyableValue value={receipt.orderId} label="order ID" />
        ) : (
          <AwaitingResult />
        )}
      </div>

      <div className="flex min-w-0 flex-col items-center gap-1 border-y border-outline-variant/30 py-md text-center">
        <span className="text-label-caps uppercase tracking-widest text-outline">Total paid</span>
        <UsdcValue value={receipt.totalPaid} className="text-headline-lg" />
      </div>

      <div className="flex min-w-0 items-center justify-between gap-md">
        <span className="text-body-sm text-outline">Receipt ID</span>
        {receipt.receiptId ? (
          <CopyableValue value={receipt.receiptId} label="receipt ID" />
        ) : (
          <AwaitingResult />
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-body-sm text-outline">Solana signature</span>
        {receipt.solanaSignature ? (
          <>
            <CopyableValue
              value={receipt.solanaSignature}
              truncated={truncateId(receipt.solanaSignature)}
              label="Solana signature"
            />
            {/* Hardening requirement A2: a non-null signature is a
                transaction reference only. Its presence alone must never
                read as verified/confirmed/paid/successful/completed —
                that determination belongs to a separate, not-yet-modeled
                backend verification field (plan §7). */}
            <span className="text-[10px] text-outline">
              Reference only — not a confirmation of settlement
            </span>
          </>
        ) : (
          <AwaitingResult />
        )}
      </div>

      {typeof receipt.auditEventCount === "number" && (
        <div className="flex min-w-0 items-center justify-between gap-md">
          <span className="text-body-sm text-outline">Audit event log</span>
          <span className="font-mono text-data-mono text-on-surface">
            {receipt.auditEventCount} events verified
          </span>
        </div>
      )}
    </section>
  );
}
