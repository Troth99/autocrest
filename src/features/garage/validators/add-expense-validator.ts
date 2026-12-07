import { z } from "zod";

export const addExpenseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Expense name is required.")
    .max(120, "Expense name must be 120 characters or fewer."),
  category: z
    .string()
    .trim()
    .min(1, "Select a category.")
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
        { error: "Select a valid category." },
      ),
    ),
  date: z
    .string()
    .trim()
    .min(1, "Expense date is required.")
    .pipe(z.iso.date("Enter a valid date.")),
  amount: z
    .string()
    .trim()
    .min(1, "Amount is required.")
    .regex(
      /^\d+(\.\d{1,2})?$/,
      "Enter an amount with up to two decimal places.",
    )
    .transform(Number)
    .pipe(
      z
        .number()
        .positive("Amount must be greater than zero.")
        .max(9999999999.99, "Amount is too large."),
    ),
  notes: z
    .string()
    .trim()
    .max(2000, "Notes must be 2000 characters or fewer.")
    .transform((value) => value || null),
});
