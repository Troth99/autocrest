import { z } from "zod";
import type { I18n } from "@lingui/core";
import { t } from "@lingui/core/macro";

export function createAddExpenseSchema(i18n: I18n) {
  return z.object({
    title: z
      .string()
      .trim()
      .min(1, t(i18n)`Expense name is required.`)
      .max(120, t(i18n)`Expense name must be 120 characters or fewer.`),
    category: z
      .string()
      .trim()
      .min(1, t(i18n)`Select a category.`)
      .pipe(
        z.enum(
          [
            "fuel",
            "charging",
            "insurance",
            "tax-registration",
            "parking-tolls",
            "cleaning",
            "accessories",
            "other",
          ],
          { error: t(i18n)`Select a valid category.` },
        ),
      ),
    date: z
      .string()
      .trim()
      .min(1, t(i18n)`Expense date is required.`)
      .pipe(z.iso.date(t(i18n)`Enter a valid date.`)),
    amount: z
      .string()
      .trim()
      .min(1, t(i18n)`Amount is required.`)
      .regex(
        /^\d+(\.\d{1,2})?$/,
        t(i18n)`Enter an amount with up to two decimal places.`,
      )
      .transform(Number)
      .pipe(
        z
          .number()
          .positive(t(i18n)`Amount must be greater than zero.`)
          .max(9999999999.99, t(i18n)`Amount is too large.`),
      ),
    notes: z
      .string()
      .trim()
      .max(2000, t(i18n)`Notes must be 2000 characters or fewer.`)
      .transform((value) => value || null),
  });
}
