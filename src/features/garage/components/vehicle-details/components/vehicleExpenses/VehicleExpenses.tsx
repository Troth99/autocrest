import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

// Sample entries for the static layout preview.
const expenses = [
  { name: "Annual insurance", category: "Insurance", date: "2 Dec 2026", dateTime: "2026-12-02", amount: "€450.00" },
  { name: "Fuel refill", category: "Fuel", date: "1 Dec 2026", dateTime: "2026-12-01", amount: "€280.00" },
  { name: "Monthly parking", category: "Parking & tolls", date: "30 Nov 2026", dateTime: "2026-11-30", amount: "€65.00" },
];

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
      <p className="mt-2 text-xs text-muted">Preview with sample expenses</p>

      <div className="mt-5">
        <p className="text-sm text-text-secondary">Total expenses</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight">€795.00</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" aria-label="Expense categories (preview)">
        {["All", "Fuel", "Charging", "Insurance", "Tax & registration", "Parking & tolls", "Cleaning", "Accessories", "Other"].map((category) => (
          <button
            key={category}
            type="button"
            disabled
            aria-pressed={category === "All"}
            className={`button-base px-3 py-1.5 text-sm ${category === "All" ? "button-primary" : "button-secondary"}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <caption className="sr-only">Sample vehicle expenses</caption>
          <thead className="border-b border-line text-text-secondary">
            <tr>
              <th scope="col" className="py-3 pr-4 font-medium">Expense</th>
              <th scope="col" className="py-3 pr-4 font-medium">Category</th>
              <th scope="col" className="py-3 pr-4 font-medium">Date</th>
              <th scope="col" className="py-3 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-b border-line">
            {expenses.map((expense) => (
              <tr key={expense.name}>
                <th scope="row" className="py-4 pr-4 font-medium">{expense.name}</th>
                <td className="py-4 pr-4 text-text-secondary">{expense.category}</td>
                <td className="whitespace-nowrap py-4 pr-4 text-text-secondary">
                  <time dateTime={expense.dateTime}>{expense.date}</time>
                </td>
                <td className="py-4 text-right font-semibold tabular-nums">{expense.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button type="button" disabled className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
        View all expenses <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </section>
  );
}
