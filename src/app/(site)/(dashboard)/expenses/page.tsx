import AllExpenses from "@/features/garage/components/AllExpenses/AllExpenses";
import { getVehicles } from "@/features/garage/actions/vehicles.actions";

type Props = {
  searchParams: Promise<{
    vehicle?: string | string[];
  }>;
};

export default async function ExpensesPage({ searchParams }: Props) {
  
  const { vehicle } = await searchParams;
  const vehicles = await getVehicles();

  return (
    <main className="page-shell">
      <AllExpenses
        vehicles={vehicles}
        selectedVehicleId={typeof vehicle === "string" ? vehicle : undefined}
      />

    </main>
  );
}
