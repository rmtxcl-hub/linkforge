import type { BillOfMaterials } from "@/lib/state/runState";
import { UsdcValue } from "@/components/shared/MonoValue";

// Internal scroll when items exceed the panel, per the responsive contract —
// this panel never grows the page past its own bounds.
//
// bom is optional: it is genuinely absent until the backend compiles one,
// which is not itself a failure — the empty state below says so neutrally
// and never claims a failure unless the run's own status does.
export function BomTable({ bom }: { bom: BillOfMaterials | undefined }) {
  if (!bom) {
    return (
      <section className="flex w-full min-w-0 flex-col rounded-xl border border-outline-variant bg-surface-container-low p-lg">
        <span className="text-label-caps uppercase tracking-widest text-outline">Final BOM</span>
        <h2 className="mt-1 text-headline-md text-on-background">Bill of Materials</h2>
        <p className="mt-md text-body-sm text-outline">BOM not available yet.</p>
      </section>
    );
  }

  return (
    <section className="flex w-full min-w-0 flex-col rounded-xl border border-outline-variant bg-surface-container-low">
      <div className="border-b border-outline-variant p-lg">
        <span className="text-label-caps uppercase tracking-widest text-outline">
          Final BOM
        </span>
        <h2 className="mt-1 text-headline-md text-on-background">Bill of Materials</h2>
      </div>

      <div className="flex max-h-80 flex-col gap-sm overflow-y-auto p-lg">
        {bom.items.map((item) => (
          <div
            key={item.id}
            className="flex min-w-0 flex-col gap-1 border border-outline-variant p-md"
          >
            <div className="flex min-w-0 items-start justify-between gap-md">
              <span className="min-w-0 truncate text-body-sm font-medium text-on-background">
                {item.name}
              </span>
              <UsdcValue value={item.price} />
            </div>
            {item.partId && (
              <span className="text-[10px] uppercase tracking-wide text-outline">
                Part: {item.partId}
              </span>
            )}
          </div>
        ))}

        <div className="mt-sm flex flex-col gap-xs border-t border-outline-variant/30 pt-sm">
          {bom.fees.map((fee) => (
            <div key={fee.label} className="flex min-w-0 items-center justify-between gap-md">
              <span className="text-[10px] uppercase tracking-wide text-outline">
                {fee.label}
              </span>
              <UsdcValue value={fee.value} className="text-[11px]" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-md border-t border-outline-variant bg-surface-container-high p-lg">
        <span className="text-label-caps uppercase tracking-widest text-outline">
          Total disbursement
        </span>
        <UsdcValue value={bom.total} className="text-headline-md font-bold text-secondary" />
      </div>
    </section>
  );
}
