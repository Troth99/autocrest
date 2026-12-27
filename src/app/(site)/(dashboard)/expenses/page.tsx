import AllExpenses from "@/features/garage/components/AllExpenses/AllExpenses";
import { getVehicles } from "@/features/garage/actions/vehicles.actions";
import { getAllVehicleExpenses } from "@/features/garage/actions/vehicle-expenses.actions";

type Props = {
  searchParams: Promise<{
    vehicle?: string | string[];
  }>;
};

export default async function ExpensesPage({ searchParams }: Props) {
  
  const { vehicle } = await searchParams;
  const vehicles = await getVehicles();

  const selectedVehicle =
    vehicles.find((item) => item.id === vehicle) ?? vehicles[0];

  const expenses = selectedVehicle
    ? await getAllVehicleExpenses(selectedVehicle.id)
    : [];

  return (
    <main className="page-shell">
      <AllExpenses
        vehicles={vehicles}
        selectedVehicleId={selectedVehicle?.id}
        expenses={expenses}
      />

    </main>
  );
}
