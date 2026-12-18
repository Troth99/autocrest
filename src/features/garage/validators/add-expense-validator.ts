import { z } from "zod";
import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";

export function createAddExpenseSchema(i18n: I18n) {
  const t = i18n._.bind(i18n);
  return z.object({
    title: z
      .string()
      .trim()
      .min(1, t(msg`Expense name is required.`))
      .max(120, t(msg`Expense name must be 120 characters or fewer.`)),
    category: z
      .string()
      .trim()
      .min(1, t(msg`Select a category.`))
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
          { error: t(msg`Select a valid category.`) },
        ),
      ),
    date: z
      .string()
      .trim()
      .min(1, t(msg`Expense date is required.`))
      .pipe(z.iso.date(t(msg`Enter a valid date.`))),
    amount: z
      .string()
      .trim()
      .min(1, t(msg`Amount is required.`))
      .regex(
        /^\d+(\.\d{1,2})?$/,
        t(msg`Enter an amount with up to two decimal places.`),
      )
      .transform(Number)
      .pipe(
        z
          .number()
          .positive(t(msg`Amount must be greater than zero.`))
          .max(9999999999.99, t(msg`Amount is too large.`)),
      ),
    notes: z
      .string()
      .trim()
      .max(2000, t(msg`Notes must be 2000 characters or fewer.`))
      .transform((value) => value || null),
  });
}
