import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { z } from "zod";
import { toErrors } from "@/features/auth/validators/zod-helpers";

export const forgotPasswordSchema = z.object({
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
});

export function createResetPasswordSchema(i18n: I18n) {
  const t = i18n._.bind(i18n);
  return z
    .object({
      newPassword: z
        .string()
        .min(8, t(msg`Password must have at least 8 characters.`)),
      confirmPassword: z.string().min(1, t(msg`Confirm your new password.`)),
    })
    .refine((values) => values.newPassword === values.confirmPassword, {
      message: t(msg`Passwords do not match.`),
      path: ["confirmPassword"],
    });
}

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<
  ReturnType<typeof createResetPasswordSchema>
>;

export function validateForgotPassword(values: ForgotPasswordValues) {
  return toErrors(forgotPasswordSchema.safeParse(values));
}

export function validateResetPassword(values: ResetPasswordValues, i18n: I18n) {
  return toErrors(createResetPasswordSchema(i18n).safeParse(values));
}
