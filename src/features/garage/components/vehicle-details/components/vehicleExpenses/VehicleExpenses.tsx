import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Plus } from "lucide-react";
import Link from "next/link";
import { getAllVehicleExpenses } from "@/features/garage/actions/vehicle-expenses.actions";
import ExpenseTable from "./ExpenseTable";
import ExpensesLink from "../add-expense/components/ViewAllExpensesButton";

export default async function VehicleExpenses({
  vehicleId,
}: {
  vehicleId: string;
}) {
  const i18n = await initLingui();
  const currencyFormatter = new Intl.NumberFormat(i18n.locale, {
    style: "currency",
    currency: "EUR",
  });

  const expenses = await getAllVehicleExpenses(vehicleId);
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );

  return (
    <section
      aria-labelledby="vehicle-expenses-heading"
      className="section-card min-w-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="vehicle-expenses-heading" className="text-lg font-semibold">
          <Trans>Expenses</Trans>
        </h2>
        <Link
          href={`/vehicles/${vehicleId}/expenses/add`}
          prefetch={true}
          className="vehicle-detail-action"
        >
          <Plus className="size-4" aria-hidden="true" />{" "}
          <Trans>Add expense</Trans>
        </Link>
      </div>
      <div className="mt-5">
        <p className="text-sm text-text-secondary">
          <Trans>Total expenses</Trans>
        </p>
        <p className="mt-1 text-3xl font-semibold tracking-tight">
          {currencyFormatter.format(total)}
        </p>
      </div>
      <ExpenseTable expenses={expenses.slice(0, 3)} variant="compact" />
      <ExpensesLink vehicleId={vehicleId} />
    </section>
  );
}
