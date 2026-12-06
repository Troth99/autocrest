"use server";

import requireUserWithMfa from "@/shared/services/auth-session.service";

export default async function addVehicleExpense(
  vehicleId: string,
  formData: FormData,
) {
  const { supabase } = await requireUserWithMfa();

  const { error } = await supabase.from("vehicle_expenses").insert({
    vehicleId,
    title: formData.get("title"),
    category: formData.get("category"),
    date: formData.get("date"),
    amount: formData.get("amount"),
    notes: formData.get("notes") || null,
  });

  if (error) {
    return { error: "Could not save the expense. Please try again." };
  }

  return { error: null };
}
