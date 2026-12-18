import { z } from "zod";
import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { toErrors } from "./zod-helpers";

// Build messages using the active client or request language, not a global instance.
export function createLoginSchema(i18n: I18n) {
  const t = i18n._.bind(i18n);
  return z.object({
    email: z.email(t(msg`Invalid email address.`)),
    password: z.string().min(1, t(msg`Password is required.`)),
    rememberMe: z.boolean(),
  });
}

export type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;

export function validateLoginForm(values: LoginFormValues, i18n: I18n) {
  return toErrors(createLoginSchema(i18n).safeParse(values));
}
