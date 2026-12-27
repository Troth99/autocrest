import { z } from "zod";
import { expenseCategoryLabels } from "@/features/garage/constants/expense-category-labels";

const optionalAmount = z.preprocess(
  (value) => value === "" ? undefined : value,
  z.coerce.number().finite().nonnegative().optional(),
).catch(undefined);

export const expenseFiltersSchema = z.object({
  category: z.string().refine((value) => value === "" || Object.hasOwn(expenseCategoryLabels, value)).catch(""),
  minAmount: optionalAmount,
  maxAmount: optionalAmount,
  dateFrom: z.iso.date().optional().catch(undefined),
  dateTo: z.iso.date().optional().catch(undefined),
}).refine(({ minAmount, maxAmount }) => minAmount === undefined || maxAmount === undefined || minAmount <= maxAmount)
  .refine(({ dateFrom, dateTo }) => !dateFrom || !dateTo || dateFrom <= dateTo);

export type ExpenseFiltersValues = z.infer<typeof expenseFiltersSchema>;
