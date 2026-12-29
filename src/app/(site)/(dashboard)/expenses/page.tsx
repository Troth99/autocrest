import AllExpenses from "@/features/garage/components/AllExpenses/AllExpenses";
import { getVehicles } from "@/features/garage/actions/vehicles.actions";
import { getExpensesForOwnedVehicle } from "@/features/garage/services/vehicle-expenses.service";
import { expenseFiltersSchema } from "@/features/garage/validators/expense-filters.validator";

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
  const parsedFilters = expenseFiltersSchema.safeParse(filterParams);
  const filters = parsedFilters.success
    ? parsedFilters.data
    : expenseFiltersSchema.parse({});
  const vehicles = await getVehicles();

  const selectedVehicle =
    vehicles.find((item) => item.id === vehicle) ?? vehicles[0];

  const expenses = selectedVehicle
    ? await getExpensesForOwnedVehicle(selectedVehicle)
    : [];

  return (
    <main className="page-shell">
      <AllExpenses
        vehicles={vehicles}
        selectedVehicleId={selectedVehicle?.id}
        expenses={expenses}
        filters={filters}
      />
    </main>
  );
}
