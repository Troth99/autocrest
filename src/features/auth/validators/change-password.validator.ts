import { z } from "zod";
import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { toErrors } from "@/features/auth/validators/zod-helpers";

export function createChangePasswordSchema(i18n: I18n) {
  const t = i18n._.bind(i18n);

  return z
    .object({
      currentPassword: z.string().min(1, t(msg`Current password is required.`)),
      newPassword: z
        .string()
        .min(8, t(msg`Password must have at least 8 characters.`)),
      confirmPassword: z.string().min(1, t(msg`Confirm your new password.`)),
    })
    .refine((values) => values.newPassword !== values.currentPassword, {
      message: t(
        msg`New password must be different from your current password.`,
      ),
      path: ["newPassword"],
    })
    .refine((values) => values.newPassword === values.confirmPassword, {
      message: t(msg`Passwords do not match.`),
      path: ["confirmPassword"],
    });
}

export type ChangePasswordFormValues = z.infer<
  ReturnType<typeof createChangePasswordSchema>
>;

export function validateChangePasswordForm(
  values: ChangePasswordFormValues,
  i18n: I18n,
) {
  return toErrors(createChangePasswordSchema(i18n).safeParse(values));
}
