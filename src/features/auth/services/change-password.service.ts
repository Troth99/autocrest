"use server";
import { createChangePasswordSchema } from "@/features/auth/validators/change-password.validator";
import { initLingui } from "@/shared/lib/i18n/server";
import { msg } from "@lingui/core/macro";
import requireUserWithMfa from "@/shared/services/auth-session.service";

function changePasswordError(
  message: string,
  field?: "currentPassword" | "newPassword",
) {
  return Object.assign(new Error(message), { field });
}

export async function changePassword(formData: FormData): Promise<void> {
  const i18n = await initLingui();

  const t = i18n._.bind(i18n);

  const { currentPassword, newPassword } = createChangePasswordSchema(i18n).parse(
    Object.fromEntries(formData),
  );

  const { supabase, user } = await requireUserWithMfa();

  if (!user.email) {
    throw changePasswordError(
      t(msg`Please sign in again before changing your password.`),
    );
  }

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
    current_password: currentPassword,
  });
  if (error) {
    if (error.code === "weak_password" || error.code === "same_password") {
      throw changePasswordError(error.message, "newPassword");
    }
    throw error;
  }
}
