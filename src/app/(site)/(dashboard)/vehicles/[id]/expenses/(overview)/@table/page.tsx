import { Suspense } from "react";
import { expenseCategoryLabels } from "@/features/garage/constants/expense-category-labels";
import FilteredExpenseTable from "@/features/garage/components/vehicle-details/components/vehicleExpenses/FilteredExpenseTable";
import ExpensesTableLoading from "./loading";

export default async function ExpensesTablePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { id } = await params;
  const { category } = await searchParams;

  const selectedCategory =
    typeof category === "string" &&
    Object.keys(expenseCategoryLabels).includes(category)
      ? category
      : "";

  return (
    <Suspense
      key={`${id}:${selectedCategory}`}
      fallback={<ExpensesTableLoading />}
    >
      <FilteredExpenseTable vehicleId={id} category={selectedCategory} />
    </Suspense>
  );
}
