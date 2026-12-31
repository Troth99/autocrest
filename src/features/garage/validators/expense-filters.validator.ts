import { z } from "zod";
import { expenseCategoryLabels } from "@/features/garage/constants/expense-category-labels";

const optionalAmount = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/)
    .transform(Number)
    .pipe(z.number().finite().nonnegative())
    .optional(),
);
const optionalDate = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.iso.date().optional(),
);

const filterFields = z.object({
  category: z
    .string()
    .refine(
      (value) => value === "" || Object.hasOwn(expenseCategoryLabels, value),
    )
    .default(""),
  minAmount: optionalAmount,
  maxAmount: optionalAmount,
  dateFrom: optionalDate,
  dateTo: optionalDate,
});

export const expenseFiltersSchema = filterFields
  .refine(
    ({ minAmount, maxAmount }) =>
      minAmount === undefined ||
      maxAmount === undefined ||
      minAmount <= maxAmount,
    { path: ["maxAmount"] },
  )
  .refine(
    ({ dateFrom, dateTo }) => !dateFrom || !dateTo || dateFrom <= dateTo,
    { path: ["dateTo"] },
  );

// Malformed bookmarks discard invalid fields; submitted forms use the strict schema.
export function normalizeExpenseFilterParams(
  params: Record<string, unknown>,
): ExpenseFiltersValues {
  const filters = {
    category: filterFields.shape.category.catch("").parse(params.category),
    minAmount: optionalAmount.catch(undefined).parse(params.minAmount),
    maxAmount: optionalAmount.catch(undefined).parse(params.maxAmount),
    dateFrom: optionalDate.catch(undefined).parse(params.dateFrom),
    dateTo: optionalDate.catch(undefined).parse(params.dateTo),
  };
  if (
    filters.minAmount !== undefined &&
    filters.maxAmount !== undefined &&
    filters.minAmount > filters.maxAmount
  ) {
    filters.minAmount = undefined;
    filters.maxAmount = undefined;
  }
  if (filters.dateFrom && filters.dateTo && filters.dateFrom > filters.dateTo) {
    filters.dateFrom = undefined;
    filters.dateTo = undefined;
  }
  return filters;
}

export type ExpenseFiltersValues = z.infer<typeof expenseFiltersSchema>;
