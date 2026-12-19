import { z } from "zod";
import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";

// Translate validation messages with the language of the current request.
export function createRegisterSchema(i18n: I18n) {
  const t = i18n._.bind(i18n);
  return z
    .object({
      username: z
        .string()
        .trim()
        .min(3, t(msg`Username must have at least 3 characters.`)),
      email: z.email(t(msg`Invalid email address.`)),
      password: z
        .string()
        .min(8, t(msg`Password must have at least 8 characters.`)),
      confirmPassword: z.string(),
    })
    .refine((values) => values.password === values.confirmPassword, {
      message: t(msg`Passwords do not match.`),
      path: ["confirmPassword"],
    });
}

// Type for the register form values derived from the schema automatically generated.
export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterSchema>
>;
