import "server-only";

import requireUserWithMfa from "@/shared/services/auth-session.service";
import type { Vehicle } from "@/features/garage/types/vehicle";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";

// Only pass a current vehicle from an authenticated ownership query, never client input.
// This lets /expenses reuse its owned vehicle list instead of querying the vehicle again.
export async function getExpensesForOwnedVehicle(
  vehicle: Vehicle,
): Promise<VehicleExpense[]> {
  const { supabase, user } = await requireUserWithMfa();

  if (vehicle.userId !== user.id || vehicle.archivedAt !== null) {
    throw new Error("Vehicle not found.");
  }

  const expenses: VehicleExpense[] = [];
  const pageSize = 1000;

  // Read every page so the list and total include all saved expenses.
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabase
      .from("vehicle_expenses")
      .select("id, title, category, date, amount")
      .eq("vehicleId", vehicle.id)
      .order("date", { ascending: false })
      .order("id", { ascending: false })
      .range(offset, offset + pageSize - 1)
      .overrideTypes<VehicleExpense[]>();

    if (error) throw error;
    expenses.push(...(data ?? []));
    if (!data || data.length < pageSize) return expenses;
  }
}
