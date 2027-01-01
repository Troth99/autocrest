import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Pencil, ReceiptText, Trash2 } from "lucide-react";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";
import { expenseCategoryLabels } from "@/features/garage/constants/expense-category-labels";
import { formatDate } from "@/shared/utils/formatDate";
import styles from "@/features/garage/styles/vehicle-expenses.module.css";

type Props = {
  expenses: VehicleExpense[];
  variant?: "default" | "compact" | "flat";
  showActions?: boolean;
  caption?: string;
  emptyMessage?: string;
};

export default async function ExpenseTable({
  expenses,
  variant = "default",
  showActions = false,
  caption,
  emptyMessage,
}: Props) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const compact = variant === "compact";
  const currencyFormatter = new Intl.NumberFormat(i18n.locale, {
    style: "currency",
    currency: "EUR",
  });
  return (
    <div className={compact
      ? "mt-5 overflow-x-auto"
      : variant === "flat"
        ? `${styles.transactions} ${styles.flatTransactions}`
        : styles.transactions}>
      <table className={`w-full ${showActions ? "min-w-[48rem]" : "min-w-[32rem]"} text-left text-sm`}>
        <caption className="sr-only">
          {caption ?? (!compact
            ? t(msg`All vehicle expenses`)
            : t(msg`Three most recent vehicle expenses`))}
        </caption>
        <thead className="border-b border-line text-text-secondary">
          <tr>
            <th scope="col" className="py-3 pr-4 font-medium">
              <Trans>Expense</Trans>
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              <Trans>Category</Trans>
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              <Trans>Date</Trans>
            </th>
            <th scope="col" className="py-3 text-right font-medium">
              <Trans>Amount</Trans>
            </th>
            {showActions && (
              <th scope="col" className="py-3 pl-4 text-right font-medium">
                <Trans>Actions</Trans>
              </th>
            )}
          </tr>
        </thead>
        <tbody className={variant === "flat" ? "divide-y divide-line" : "divide-y divide-line border-b border-line"}>
          {expenses.length === 0 && (
            <tr>
              <td colSpan={showActions ? 5 : 4} className={variant === "flat" ? "py-8 text-center text-muted" : "py-4 text-text-secondary"}>
                {emptyMessage ?? t(msg`No expenses recorded yet.`)}
              </td>
            </tr>
          )}
          {expenses.map((expense) => (
            <tr key={expense.id} data-category={expense.category}>
              <th scope="row" className="py-4 pr-4 font-medium">
                {!compact ? (
                  <span className="flex items-center gap-3">
                    <span className={styles.receiptIcon}>
                      <ReceiptText className="size-4" aria-hidden="true" />
                    </span>
                    {expense.title}
                  </span>
                ) : (
                  expense.title
                )}
              </th>
              <td className="py-4 pr-4 text-text-secondary">
                <span className={!compact ? styles.category : undefined}>
                  {getVehicleDetailsMessage(
                    expenseCategoryLabels[expense.category] ?? expense.category,
                    i18n,
                  )}
                </span>
              </td>
              <td className="whitespace-nowrap py-4 pr-4 text-text-secondary">
                <time dateTime={expense.date}>
                  {formatDate(expense.date, i18n.locale)}
                </time>
              </td>
              <td className="py-4 text-right font-semibold tabular-nums">
                {currencyFormatter.format(Number(expense.amount))}
              </td>
              {showActions && (
                <td className="py-4 pl-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      disabled
                      className="button-base gap-1.5 rounded-lg border border-info-border bg-info-soft px-3 py-2 text-xs font-semibold text-info-strong disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Pencil className="size-3.5" aria-hidden="true" />
                      <Trans>Edit</Trans>
                    </button>
                    <button
                      type="button"
                      disabled
                      className="button-base gap-1.5 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                      <Trans>Delete</Trans>
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
