import { Plus, ReceiptText } from "lucide-react";
import Link from "next/link";

export default function VehicleExpenses({
  vehicleId,
}: {
  vehicleId: string;
}) {
  return (
    <section
      aria-labelledby="vehicle-expenses-heading"
      className="section-card min-w-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="vehicle-expenses-heading" className="text-lg font-semibold">
          Expenses
        </h2>
        <Link
          href={`/vehicles/${vehicleId}/expenses/add`}
          prefetch={true}
          className="vehicle-detail-action"
        >
          <Plus className="size-4" aria-hidden="true" /> Add expense
        </Link>
      </div>
      <div className="flex items-start gap-3 border-b border-line py-6">
        <ReceiptText
          className="mt-1 size-5 shrink-0 text-accent"
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-medium">A clearer view of vehicle costs.</p>
          <p className="mt-1 text-sm leading-6 text-text-secondary">
            Expense tracking is coming soon. Parts and labour costs can already be
            saved in service records.
          </p>
        </div>
      </div>
    </section>
  );
}
