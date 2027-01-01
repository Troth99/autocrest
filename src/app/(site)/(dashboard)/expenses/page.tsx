import AllExpenses from "@/features/garage/components/AllExpenses/AllExpenses";
import { getVehicles } from "@/features/garage/actions/vehicles.actions";
import {
  getExpensesForOwnedVehicle,
  getExpenseSummaryForOwnedVehicle,
} from "@/features/garage/services/vehicle-expenses.service";
import { normalizeExpenseFilterParams } from "@/features/garage/validators/expense-filters.validator";

type Props = {
  searchParams: Promise<{
    vehicle?: string | string[];
    category?: string | string[];
    minAmount?: string | string[];
    maxAmount?: string | string[];
    dateFrom?: string | string[];
    dateTo?: string | string[];
  }>;
};

export default async function ExpensesPage({ searchParams }: Props) {
  const { vehicle, ...filterParams } = await searchParams;
  const filters = normalizeExpenseFilterParams(filterParams);
  const vehicles = await getVehicles();

  const selectedVehicle =
    vehicles.find((item) => item.id === vehicle) ?? vehicles[0];

  const [expenses, summary] = selectedVehicle
    ? await Promise.all([
        getExpensesForOwnedVehicle(selectedVehicle, filters),
        getExpenseSummaryForOwnedVehicle(selectedVehicle),
      ])
    : [[], { totalAmount: 0, expenseCount: 0 }];

  return (
    <main className="page-shell">
      <AllExpenses
        vehicles={vehicles}
        selectedVehicleId={selectedVehicle?.id}
        expenses={expenses}
        summary={summary}
        filters={filters}
      />
    </main>
  );
}
