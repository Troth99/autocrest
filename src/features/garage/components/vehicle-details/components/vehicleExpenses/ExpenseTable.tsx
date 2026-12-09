import { ReceiptText } from "lucide-react";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";
import { expenseCategoryLabels } from "@/features/garage/constants/expense-category-labels";
import { formatDate } from "@/shared/utils/formatDate";
import styles from "./vehicle-expenses.module.css";

const currencyFormatter = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
});

type Props = {
  expenses: VehicleExpense[];
  compact?: boolean;
  emptyMessage?: string;
};

export default function ExpenseTable({
  expenses,
  compact = false,
  emptyMessage = "No expenses recorded yet.",
}: Props) {
  return (
    <div className={!compact ? styles.transactions : "mt-5 overflow-x-auto"}>
      <table className="w-full min-w-[32rem] text-left text-sm">
        <caption className="sr-only">
          {!compact ? "All vehicle expenses" : "Three most recent vehicle expenses"}
        </caption>
        <thead className="border-b border-line text-text-secondary">
          <tr>
            <th scope="col" className="py-3 pr-4 font-medium">Expense</th>
            <th scope="col" className="py-3 pr-4 font-medium">Category</th>
            <th scope="col" className="py-3 pr-4 font-medium">Date</th>
            <th scope="col" className="py-3 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line border-b border-line">
          {expenses.length === 0 && (
            <tr>
              <td colSpan={4} className="py-4 text-text-secondary">
                {emptyMessage}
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
                  {expenseCategoryLabels[expense.category] ?? expense.category}
                </span>
              </td>
              <td className="whitespace-nowrap py-4 pr-4 text-text-secondary">
                <time dateTime={expense.date}>{formatDate(expense.date)}</time>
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
