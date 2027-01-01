import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Pencil, Plus, ReceiptText, Trash2 } from "lucide-react";
import Link from "next/link";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";
import { expenseCategoryLabels } from "@/features/garage/constants/expense-category-labels";
import ExpenseFilters from "@/features/garage/components/AllExpenses/ExpenseFilters";
import type { ExpenseFiltersValues } from "@/features/garage/validators/expense-filters.validator";
import { formatDate } from "@/shared/utils/formatDate";
import styles from "@/features/garage/styles/vehicle-expenses.module.css";
import type { Vehicle } from "@/features/garage/types/vehicle";
import ExpenseVehicleSelect from "@/features/garage/components/AllExpenses/ExpenseVEhicleSelect";
import { getExpenseFilterParams } from "@/features/garage/utils/expense-filter-params";

type Props = {
  vehicles: Vehicle[];
  selectedVehicleId?: string;
  expenses: VehicleExpense[];
  filters: ExpenseFiltersValues;
  summary: {
    totalAmount: number;
    expenseCount: number;
  };
};

export default async function AllExpenses({
  vehicles: savedVehicles,
  selectedVehicleId,
  expenses: vehicleExpenses,
  filters,
  summary,
}: Props) {

  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const hasFilters = Object.values(filters).some((value) => value !== undefined && value !== "");

  const vehicles = savedVehicles.map((vehicle) => ({
    id: vehicle.id,
    name: `${vehicle.make} ${vehicle.model}`,
    plate: vehicle.plate ?? "",
  }));

  const currency = new Intl.NumberFormat(i18n.locale, { style: "currency", currency: "EUR" });

  const selectedVehicle =
    vehicles.find((vehicle) => vehicle.id === selectedVehicleId) ?? vehicles[0];

  const addExpenseParams = getExpenseFilterParams(filters);
  addExpenseParams.set("from", "expenses");

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title"><Trans>All expenses</Trans></h1>
          <p className="mt-2 text-sm text-text-secondary"><Trans>Track and review your vehicle spending.</Trans></p>
        </div>
      </header>
      {!selectedVehicle ? (
        <div className="section-card text-sm text-muted"><Trans>No vehicles to show yet.</Trans></div>
      ) : (
        <ExpenseVehicleSelect
          vehicles={vehicles}
          selectedVehicleId={selectedVehicle.id}
        >
          <dl className="section-card grid grid-cols-2 divide-x divide-line">
            <div>
              <dt className="text-sm text-text-secondary"><Trans>Total for this vehicle</Trans></dt>
              <dd className="mt-1 expense-summary-value">{currency.format(summary.totalAmount)}</dd>
            </div>
            <div className="pl-5 sm:pl-10">
              <dt className="text-sm text-text-secondary"><Trans>All recorded expenses</Trans></dt>
              <dd className="mt-1 expense-summary-value">{summary.expenseCount.toLocaleString(i18n.locale)}</dd>
            </div>
          </dl>

          <ExpenseFilters vehicleId={selectedVehicle.id} filters={filters}>
            <section className="section-card min-w-0" aria-label={t(msg`Transactions`)}>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                <div>
                  <h2 className="text-base font-semibold"><Trans>Transactions</Trans></h2>
                  <p className="field-description">
                    <Trans>
                      Matching expenses: {vehicleExpenses.length.toLocaleString(i18n.locale)}
                    </Trans>
                  </p>
                </div>
                <div className="flex w-full flex-wrap items-end gap-3 sm:w-auto">
                  <Link href={`/vehicles/${selectedVehicle.id}/expenses/add?${addExpenseParams}`} className="button-base h-10 w-auto shrink-0 gap-2 rounded-lg border border-info-border bg-info-soft px-4 text-sm font-semibold text-info-strong">
                    <Plus className="size-4" aria-hidden="true" />
                    <Trans>Add expense</Trans>
                  </Link>
                </div>
              </div>
              <div className={`${styles.transactions} ${styles.flatTransactions}`}>
                <table className="w-full min-w-[48rem] text-left text-sm">
                  <caption className="sr-only"><Trans>Expenses for {selectedVehicle.name}</Trans></caption>
                  <thead className="border-b border-line text-text-secondary">
                    <tr>
                      <th scope="col" className="py-3 pr-4 font-medium"><Trans>Expense</Trans></th>
                      <th scope="col" className="py-3 pr-4 font-medium"><Trans>Category</Trans></th>
                      <th scope="col" className="py-3 pr-4 font-medium"><Trans>Date</Trans></th>
                      <th scope="col" className="py-3 text-right font-medium"><Trans>Amount</Trans></th>
                      <th scope="col" className="py-3 pl-4 text-right font-medium"><Trans>Actions</Trans></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {vehicleExpenses.map((expense) => (
                      <tr key={expense.id} data-category={expense.category}>
                        <th scope="row" className="py-4 pr-4 font-medium"><span className="flex items-center gap-3"><span className={styles.receiptIcon}><ReceiptText className="size-4" aria-hidden="true" /></span>{expense.title}</span></th>
                        <td className="py-4 pr-4 text-text-secondary"><span className={styles.category}>{getVehicleDetailsMessage(expenseCategoryLabels[expense.category] ?? expense.category, i18n)}</span></td>
                        <td className="whitespace-nowrap py-4 pr-4 text-text-secondary"><time dateTime={expense.date}>{formatDate(expense.date, i18n.locale)}</time></td>
                        <td className="py-4 text-right font-semibold tabular-nums">{currency.format(expense.amount)}</td>
                        <td className="py-4 pl-4">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              disabled
                              className="button-base gap-1.5 rounded-lg border border-info-border bg-info-soft px-3 py-2 text-xs font-semibold text-info-strong disabled:cursor-not-allowed disabled:opacity-100"
                            >
                              <Pencil className="size-3.5" aria-hidden="true" />
                              <Trans>Edit</Trans>
                            </button>
                            <button
                              type="button"
                              disabled
                              className="button-base gap-1.5 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 disabled:cursor-not-allowed disabled:opacity-100 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
                            >
                              <Trash2 className="size-3.5" aria-hidden="true" />
                              <Trans>Delete</Trans>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {vehicleExpenses.length === 0 && (
                      <tr><td colSpan={5} className="py-8 text-center text-muted">{hasFilters ? <Trans>No expenses match these filters.</Trans> : <Trans>No expenses recorded yet.</Trans>}</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </ExpenseFilters>
        </ExpenseVehicleSelect>
      )}
    </div>
  );
}
