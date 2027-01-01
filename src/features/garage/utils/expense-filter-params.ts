import {
  normalizeExpenseFilterParams,
  type ExpenseFiltersValues,
} from "@/features/garage/validators/expense-filters.validator";

export const expenseFilterKeys = [
  "category", "minAmount", "maxAmount", "dateFrom", "dateTo",
] as const;

export function getExpenseFilterParams(filters: ExpenseFiltersValues) {
  const params = new URLSearchParams();
  for (const key of expenseFilterKeys) {
    const value = filters[key];
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  return params;
}

export function getExpenseReturnHref(
  vehicleId: string,
  searchParams: Record<string, string | string[] | undefined>,
) {
  if (searchParams.from !== "expenses") return undefined;

  const filters = normalizeExpenseFilterParams(searchParams);
  const params = getExpenseFilterParams(filters);
  params.set("vehicle", vehicleId);
  return `/expenses?${params}`;
}
