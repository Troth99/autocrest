"use server";

import { initLingui } from "@/shared/lib/i18n/server";
import { msg } from "@lingui/core/macro";
import { cache } from "react";
import { revalidatePath } from "next/cache";
import requireUserWithMfa from "@/shared/services/auth-session.service";
import { getVehicleById } from "@/features/garage/actions/vehicles.actions";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";
import type {
  AddExpenseFormState,
  ExpenseErrors,
} from "@/features/garage/types/add-expense.form";
import { createAddExpenseSchema } from "@/features/garage/validators/add-expense-validator";
import { getFieldErrors } from "@/shared/validators/getFieldErrors";

export async function addVehicleExpense(
  vehicleId: string,
  formData: FormData,
): Promise<AddExpenseFormState> {
  const { supabase } = await requireUserWithMfa();

  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const result = createAddExpenseSchema(i18n).safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!result.success) {
    return {
      error: null,
      fieldErrors: getFieldErrors<keyof ExpenseErrors>(result.error),
    };
  }

  const { error } = await supabase.from("vehicle_expenses").insert({
    vehicleId,
    ...result.data,
  });

  if (error) {
    return {
      error: t(msg`Could not save the expense. Please try again.`),
      fieldErrors: {},
    };
  }

  revalidatePath("/expenses");
  return { error: null, fieldErrors: {} };
}

export async function getAllVehicleExpenses(
  vehicleId: string,
): Promise<VehicleExpense[]> {
  return await getAllVehicleExpensesForRender(vehicleId);
}

// The layout summary and parallel-route table both fetch this vehicle's expenses.
// React cache shares their result within one server render to avoid duplicate queries.
// Each new request fetches fresh data; results are not shared between users.
const getAllVehicleExpensesForRender = cache(fetchVehicleExpenses);

async function fetchVehicleExpenses(
  vehicleId: string,
): Promise<VehicleExpense[]> {
  const vehicle = await getVehicleById(vehicleId);
  if (!vehicle) throw new Error("Vehicle not found.");

  const { supabase } = await requireUserWithMfa();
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

export async function getVehicleExpensesByVehicleIdAndCategory(
  vehicleId: string,
  category: string,
): Promise<VehicleExpense[]> {
  const vehicle = await getVehicleById(vehicleId);

  if (!vehicle) throw new Error("Vehicle not found.");

  const { supabase } = await requireUserWithMfa();

  const { data, error } = await supabase
    .from("vehicle_expenses")
    .select("id, title, category, date, amount")
    .eq("vehicleId", vehicle.id)
    .eq("category", category)
    .order("date", { ascending: false })
    .order("id", { ascending: false })
    .overrideTypes<VehicleExpense[]>();

  if (error) throw error;

  return data ?? [];
}
