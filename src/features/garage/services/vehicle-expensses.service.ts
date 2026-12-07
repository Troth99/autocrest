"use server";

import requireUserWithMfa from "@/shared/services/auth-session.service";
import type {
  AddExpenseFormState,
  ExpenseErrors,
} from "@/features/garage/types/add-expense.form";
import { addExpenseSchema } from "@/features/garage/validators/add-expense-validator";
import { getFieldErrors } from "@/shared/validators/getFieldErrors";

export async function addVehicleExpense(
  vehicleId: string,
  formData: FormData,
): Promise<AddExpenseFormState> {
  const { supabase } = await requireUserWithMfa();

  const result = addExpenseSchema.safeParse(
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
      error: "Could not save the expense. Please try again.",
      fieldErrors: {},
    };
  }

  return { error: null, fieldErrors: {} };
}

export async function getVehicleExpensesByVehicleId(vehicleId: string) {
  return null;
}

export async function getVehicleExpensesByVehicleIdAndCategory(
  vehicleId: string,
  category: string,
) {
  return null;
}
