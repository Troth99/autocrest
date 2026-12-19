import {
  getAllVehicleExpenses,
  getVehicleExpensesByVehicleIdAndCategory,
} from "@/features/garage/actions/vehicle-expenses.actions";
import ExpenseTable from "./ExpenseTable";
import { Plural } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";

export default async function FilteredExpenseTable({
  vehicleId,
  category,
}: {
  vehicleId: string;
  category: string;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const expenses = category
    ? await getVehicleExpensesByVehicleIdAndCategory(vehicleId, category)
    : await getAllVehicleExpenses(vehicleId);

  return (
    <>
      <p className="mt-4 text-sm text-text-secondary">
        <Plural value={expenses.length} one="# expense" other="# expenses" />
      </p>
      <ExpenseTable
        expenses={expenses}
        emptyMessage={
          category
            ? t(msg`No expenses in this category.`)
            : t(msg`No expenses recorded yet.`)
        }
      />
    </>
  );
}
