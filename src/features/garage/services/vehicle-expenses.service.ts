import "server-only";

import requireUserWithMfa from "@/shared/services/auth-session.service";
import type { Vehicle } from "@/features/garage/types/vehicle";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";
import type { ExpenseFiltersValues } from "@/features/garage/validators/expense-filters.validator";

// Only pass a current vehicle from an authenticated ownership query, never client input.
// This lets /expenses reuse its owned vehicle list instead of querying the vehicle again.
export async function getExpensesForOwnedVehicle(
  vehicle: Vehicle,
  filters?: ExpenseFiltersValues,
): Promise<VehicleExpense[]> {
  const { supabase, user } = await requireUserWithMfa();

  if (vehicle.userId !== user.id || vehicle.archivedAt !== null) {
    throw new Error("Vehicle not found.");
  }

  const expenses: VehicleExpense[] = [];
  const pageSize = 1000;

  // Read every page so the list and total include all saved expenses.
  for (let offset = 0; ; offset += pageSize) {
    let query = supabase
      .from("vehicle_expenses")
      .select("id, title, category, date, amount")
      .eq("vehicleId", vehicle.id);

    if (filters?.category) {
      query = query.eq("category", filters.category);
    }
    if (filters?.minAmount !== undefined) {
      query = query.gte("amount", filters.minAmount);
    }
    if (filters?.maxAmount !== undefined) {
      query = query.lte("amount", filters.maxAmount);
    }
    if (filters?.dateFrom) {
      query = query.gte("date", filters.dateFrom);
    }
    if (filters?.dateTo) {
      query = query.lte("date", filters.dateTo);
    }

    const { data, error } = await query
      .order("date", { ascending: false })
      .order("id", { ascending: false })
      .range(offset, offset + pageSize - 1)
      .overrideTypes<VehicleExpense[]>();

    if (error) throw error;
    expenses.push(...(data ?? []));
    if (!data || data.length < pageSize) return expenses;
  }
}

export async function getExpenseSummaryForOwnedVehicle(
  vehicle: Vehicle,
): Promise<{ totalAmount: number; expenseCount: number }> {
  const { supabase, user } = await requireUserWithMfa();

  if (vehicle.userId !== user.id || vehicle.archivedAt !== null) {
    throw new Error("Vehicle not found.");
  }

  const { data, error } = await supabase
    .rpc("get_vehicle_expense_summary", {
      target_vehicle_id: vehicle.id,
    })
    .single<{ total_amount: number; expense_count: number }>();

  if (error) throw error;
  if (!data) throw new Error("Expense summary could not be loaded.");

  return {
    totalAmount: Number(data.total_amount),
    expenseCount: Number(data.expense_count),
  };
}
