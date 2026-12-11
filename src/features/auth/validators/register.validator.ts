import { z } from "zod";
import type { I18n } from "@lingui/core";
import { t } from "@lingui/core/macro";

// Translate validation messages with the language of the current request.
export function createRegisterSchema(i18n: I18n) {
  return z
    .object({
      username: z.string().trim().min(3, t(i18n)`Username must have at least 3 characters.`),
      email: z.email(t(i18n)`Invalid email address.`),
      password: z.string().min(8, t(i18n)`Password must have at least 8 characters.`),
      confirmPassword: z.string(),
    })
    .refine((values) => values.password === values.confirmPassword, {
      message: t(i18n)`Passwords do not match.`,
      path: ["confirmPassword"],
    });
}

// Type for the register form values derived from the schema automatically generated.
export type RegisterFormValues = z.infer<ReturnType<typeof createRegisterSchema>>;

