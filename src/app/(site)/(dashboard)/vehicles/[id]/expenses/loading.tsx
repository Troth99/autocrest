import { initLingui } from "@/shared/lib/i18n/server";
import ScrollReset from "@/shared/components/ScrollReset/ScrollReset";
import ExpensesSkeleton from "@/features/garage/components/AllExpenses/ExpensesSkeleton";

export default async function ExpensesLoading() {
  await initLingui();
  return (
    <main className="page-shell">
      <ScrollReset />
      <ExpensesSkeleton />
    </main>
  );
}
