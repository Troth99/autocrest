import { CarFront, Pencil, Plus, ReceiptText, Trash2 } from "lucide-react";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";
import { expenseCategoryLabels, expenseCategoryOptions } from "@/features/garage/constants/expense-category-labels";
import { formatDate } from "@/shared/utils/formatDate";
import styles from "@/features/garage/components/vehicle-details/components/vehicleExpenses/vehicle-expenses.module.css";

type ExpenseVehicle = { id: string; name: string; plate: string };
type Expense = VehicleExpense & { vehicleId: string };

const sampleVehicles: ExpenseVehicle[] = [
  { id: "golf", name: "Volkswagen Golf", plate: "CA 1234 AB" },
  { id: "bmw", name: "BMW 320d", plate: "CB 5678 CD" },
];

const sampleExpenses: Expense[] = [
  { id: "1", vehicleId: "golf", title: "Full tank", category: "fuel", date: "2026-12-22", amount: 78.5 },
  { id: "2", vehicleId: "golf", title: "Annual insurance", category: "insurance", date: "2026-12-18", amount: 245 },
  { id: "3", vehicleId: "golf", title: "Car wash", category: "cleaning", date: "2026-12-15", amount: 15 },
  { id: "4", vehicleId: "golf", title: "City parking", category: "parking-tolls", date: "2026-12-10", amount: 8 },
  { id: "5", vehicleId: "bmw", title: "Diesel refill", category: "fuel", date: "2026-12-23", amount: 92 },
  { id: "6", vehicleId: "bmw", title: "Winter floor mats", category: "accessories", date: "2026-12-17", amount: 65 },
  { id: "7", vehicleId: "bmw", title: "Annual road tax", category: "tax-registration", date: "2026-12-05", amount: 120 },
];

export default function AllExpenses() {
  const vehicles = sampleVehicles;
  const expenses = sampleExpenses;
  const selectedVehicle = vehicles[0];
  const vehicleExpenses = expenses
    .filter((expense) => expense.vehicleId === selectedVehicle?.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const total = vehicleExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const currency = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" });

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">All expenses</h1>
          <p className="mt-2 text-sm text-text-secondary">Track and review your vehicle spending.</p>
        </div>
      </header>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-info-border bg-info-soft px-4 py-4 sm:px-5">
        <span className="vehicle-photo-icon" aria-hidden="true">
          <CarFront className="size-6" />
        </span>
        {vehicles.length > 1 && (
          <div className="form-field min-w-0 flex-1 sm:max-w-sm">
            <label htmlFor="preview-expense-vehicle" className="text-xs font-semibold uppercase tracking-wide text-info-strong">Expenses for</label>
            <select id="preview-expense-vehicle" className="form-select h-11 border-info-border bg-panel font-medium text-text-primary shadow-sm disabled:cursor-not-allowed disabled:opacity-100" defaultValue={selectedVehicle.id} disabled>
              {vehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>{vehicle.name} · {vehicle.plate}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {!selectedVehicle ? (
        <div className="section-card text-sm text-muted">No vehicles to show yet.</div>
      ) : (
        <>
          <dl className="section-card grid grid-cols-2 divide-x divide-line">
            <div>
              <dt className="text-sm text-text-secondary">Total expenses</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{currency.format(total)}</dd>
            </div>
            <div className="pl-5 sm:pl-10">
              <dt className="text-sm text-text-secondary">Recorded expenses</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{vehicleExpenses.length.toLocaleString("en-GB")}</dd>
            </div>
          </dl>

          <section className="section-card min-w-0" aria-label="Transactions">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <h2 className="text-base font-semibold">Transactions</h2>
                <p className="mt-1 text-sm text-text-secondary">{vehicleExpenses.length} expenses · Most recent first</p>
              </div>
              <div className="flex w-full flex-wrap items-end gap-3 sm:w-auto">
              <div className="form-field min-w-0 flex-1 sm:w-52 sm:flex-none">
                <label htmlFor="preview-expense-category">Category</label>
                <select id="preview-expense-category" className="form-select h-10 border-info-border bg-info-soft font-medium text-text-primary disabled:cursor-not-allowed disabled:opacity-100" defaultValue="" disabled>
                  <option value="">All categories</option>
                  {expenseCategoryOptions.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <button type="button" disabled className="button-base h-10 w-auto shrink-0 gap-2 rounded-lg border border-info-border bg-info-soft px-4 text-sm font-semibold text-info-strong disabled:cursor-not-allowed disabled:opacity-100">
                <Plus className="size-4" aria-hidden="true" />
                Add expense
              </button>
              </div>
            </div>
            <div className={`${styles.transactions} [&_table]:border-collapse [&_table]:border-spacing-0 [&_tbody_tr>td]:rounded-none [&_tbody_tr>th]:rounded-none [&_thead]:bg-input/30`}>
              <table className="w-full min-w-[48rem] text-left text-sm">
                <caption className="sr-only">Expenses for {selectedVehicle.name}</caption>
                <thead className="border-b border-line text-text-secondary">
                  <tr>
                    <th scope="col" className="py-3 pr-4 font-medium">Expense</th>
                    <th scope="col" className="py-3 pr-4 font-medium">Category</th>
                    <th scope="col" className="py-3 pr-4 font-medium">Date</th>
                    <th scope="col" className="py-3 text-right font-medium">Amount</th>
                    <th scope="col" className="py-3 pl-4 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {vehicleExpenses.map((expense) => (
                    <tr key={expense.id} data-category={expense.category}>
                      <th scope="row" className="py-4 pr-4 font-medium"><span className="flex items-center gap-3"><span className={styles.receiptIcon}><ReceiptText className="size-4" aria-hidden="true" /></span>{expense.title}</span></th>
                      <td className="py-4 pr-4 text-text-secondary"><span className={styles.category}>{expenseCategoryLabels[expense.category] ?? expense.category}</span></td>
                      <td className="whitespace-nowrap py-4 pr-4 text-text-secondary"><time dateTime={expense.date}>{formatDate(expense.date, "en-GB")}</time></td>
                      <td className="py-4 text-right font-semibold tabular-nums">{currency.format(expense.amount)}</td>
                      <td className="py-4 pl-4">
                        <div className="flex justify-end gap-2">
                          <button type="button" disabled className="button-base gap-1.5 rounded-lg border border-info-border bg-info-soft px-3 py-2 text-xs font-semibold text-info-strong disabled:cursor-not-allowed disabled:opacity-100">
                            <Pencil className="size-3.5" aria-hidden="true" />
                            Edit
                          </button>
                          <button type="button" disabled className="button-base gap-1.5 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 disabled:cursor-not-allowed disabled:opacity-100 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
                            <Trash2 className="size-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {vehicleExpenses.length === 0 && (
                    <tr><td colSpan={5} className="py-8 text-center text-muted">No expenses recorded yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
          <p className="text-xs text-muted">Static preview with sample data</p>
        </>
      )}
    </div>
  );
}
