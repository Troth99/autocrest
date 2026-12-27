import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { ReceiptText } from "lucide-react";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";
import { expenseCategoryLabels } from "@/features/garage/constants/expense-category-labels";
import { formatDate } from "@/shared/utils/formatDate";
import styles from "@/features/garage/styles/vehicle-expenses.module.css";

type Props = {
  expenses: VehicleExpense[];
  compact?: boolean;
  emptyMessage?: string;
};

export default async function ExpenseTable({
  expenses,
  compact = false,
  emptyMessage,
}: Props) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const currencyFormatter = new Intl.NumberFormat(i18n.locale, {
    style: "currency",
    currency: "EUR",
  });
  return (
    <div className={!compact ? styles.transactions : "mt-5 overflow-x-auto"}>
      <table className="w-full min-w-[32rem] text-left text-sm">
        <caption className="sr-only">
          {!compact
            ? t(msg`All vehicle expenses`)
            : t(msg`Three most recent vehicle expenses`)}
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
          </tr>
        </thead>
        <tbody className="divide-y divide-line border-b border-line">
          {expenses.length === 0 && (
            <tr>
              <td colSpan={4} className="py-4 text-text-secondary">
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
