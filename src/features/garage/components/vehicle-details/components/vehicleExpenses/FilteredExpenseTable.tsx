import {
  getAllVehicleExpenses,
  getVehicleExpensesByVehicleIdAndCategory,
} from "@/features/garage/services/vehicle-expensses.service";
import ExpenseTable from "./ExpenseTable";

export default async function FilteredExpenseTable({
  vehicleId,
  category,
}: {
  vehicleId: string;
  category: string;
}) {
  const expenses = category
    ? await getVehicleExpensesByVehicleIdAndCategory(vehicleId, category)
    : await getAllVehicleExpenses(vehicleId);

  return (
    <>
      <p className="mt-4 text-sm text-text-secondary">
        {expenses.length} {expenses.length === 1 ? "expense" : "expenses"}
      </p>
      <ExpenseTable
        expenses={expenses}
        emptyMessage={category ? "No expenses in this category." : "No expenses recorded yet."}
      />
    </>
  );
}
