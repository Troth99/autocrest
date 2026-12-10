import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { notFound } from "next/navigation";
import { getVehicleById } from "@/features/garage/services/vehicles.service";
import { getAllVehicleExpenses } from "@/features/garage/services/vehicle-expensses.service";
import ExpenseCategoryFilter from "@/features/garage/components/vehicle-details/components/vehicleExpenses/ExpenseCategoryFilter";
import ExpensesScrollReset from "@/features/garage/components/vehicle-details/components/vehicleExpenses/ExpensesScrollReset";

const currencyFormatter = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
});

export default async function ExpensesLayout({
  children,
  table,
  params,
}: {
  children: ReactNode;
  table: ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);
  if (!vehicle) notFound();

  const expenses = await getAllVehicleExpenses(vehicle.id);
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  return (
    <main className="page-shell space-y-6">
      <ExpensesScrollReset />
      <Link href={`/vehicles/${vehicle.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-accent">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to vehicle
      </Link>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">All expenses</h1>
          <p className="mt-2 text-sm text-text-secondary">Track and review your vehicle spending.</p>
        </div>
        <Link href={`/vehicles/${vehicle.id}/expenses/add`} prefetch={true} className="vehicle-detail-action">
          <Plus className="size-4" aria-hidden="true" /> Add expense
        </Link>
      </header>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-border-input dark:border-line/60 py-5">
        <div>
          <p className="text-sm text-text-secondary">Total expenses</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">{currencyFormatter.format(total)}</p>
        </div>
        <div className="border-l border-border-input dark:border-line/60 pl-10">
          <p className="text-sm text-text-secondary">Recorded expenses</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{expenses.length}</p>
        </div>
      </div>
      <section aria-labelledby="transactions-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="transactions-heading" className="text-base font-semibold">Transactions</h2>
            <p className="mt-1 text-sm text-text-secondary">Most recent first</p>
          </div>
          <ExpenseCategoryFilter vehicleId={vehicle.id} />
        </div>
        {table}
      </section>
      {children}
    </main>
  );
}
