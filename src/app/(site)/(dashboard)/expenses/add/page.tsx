import { redirect } from "next/navigation";
import { getVehicles } from "@/features/garage/actions/vehicles.actions";
import AddExpenseVehicleSelect from "@/features/garage/components/vehicle-details/components/add-expense/AddExpenseVehicleSelect";

export default async function AddExpensePage() {
  const vehicles = await getVehicles();

  if (vehicles.length === 1) {
    redirect(`/vehicles/${vehicles[0].id}/expenses/add?from=expenses`);
  }

  return <AddExpenseVehicleSelect vehicles={vehicles} />;
}
