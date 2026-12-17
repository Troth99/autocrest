import {
  getAllVehicleExpenses,
  getVehicleExpensesByVehicleIdAndCategory,
} from "@/features/garage/services/vehicle-expensses.service";
import ExpenseTable from "./ExpenseTable";
import { Plural } from "@lingui/react/macro";
import { t } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";

export default async function FilteredExpenseTable({
  vehicleId,
  category,
}: {
  vehicleId: string;
  category: string;
}) {
  const i18n = await initLingui();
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
        emptyMessage={category ? t(i18n)`No expenses in this category.` : t(i18n)`No expenses recorded yet.`}
      />
    </>
  );
}
