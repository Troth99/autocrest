import ExpensesSkeleton from "@/features/garage/components/AllExpenses/ExpensesSkeleton";
import { initLingui } from "@/shared/lib/i18n/server";

export default async function ExpensesLoading() {
  await initLingui();

  return (
    <main className="page-shell">
      <ExpensesSkeleton />
    </main>
  );
}
