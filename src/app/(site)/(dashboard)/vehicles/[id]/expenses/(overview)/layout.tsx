import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { notFound } from "next/navigation";
import { getVehicleById } from "@/features/garage/actions/vehicles.actions";
import { getAllVehicleExpenses } from "@/features/garage/actions/vehicle-expenses.actions";
import ExpenseCategoryFilter from "@/features/garage/components/vehicle-details/components/vehicleExpenses/ExpenseCategoryFilter";
import ScrollReset from "@/shared/components/ScrollReset/ScrollReset";
import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";

export default async function ExpensesLayout({
  children,
  table,
  params,
}: {
  children: ReactNode;
  table: ReactNode;
  params: Promise<{ id: string }>;
}) {
  const i18n = await initLingui();
  const currencyFormatter = new Intl.NumberFormat(i18n.locale, {
    style: "currency",
    currency: "EUR",
  });
  const { id } = await params;
  const vehicle = await getVehicleById(id);
  if (!vehicle) notFound();

  const expenses = await getAllVehicleExpenses(vehicle.id);
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );

  return (
    <main className="page-shell space-y-6">
      <ScrollReset />
      <Link
        href={`/vehicles/${vehicle.id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-accent"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />{" "}
        <Trans>Back to vehicle</Trans>
      </Link>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">
            <Trans>All expenses</Trans>
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            <Trans>Track and review your vehicle spending.</Trans>
          </p>
        </div>
        <Link
          href={`/vehicles/${vehicle.id}/expenses/add`}
          prefetch={true}
          className="vehicle-detail-action"
        >
          <Plus className="size-4" aria-hidden="true" />{" "}
          <Trans>Add expense</Trans>
        </Link>
      </header>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-border-input dark:border-line/60 py-5">
        <div>
          <p className="text-sm text-text-secondary">
            <Trans>Total expenses</Trans>
          </p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">
            {currencyFormatter.format(total)}
          </p>
        </div>
        <div className="border-l border-border-input dark:border-line/60 pl-10">
          <p className="text-sm text-text-secondary">
            <Trans>Recorded expenses</Trans>
          </p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
            {expenses.length.toLocaleString(i18n.locale)}
          </p>
        </div>
      </div>
      <section aria-labelledby="transactions-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="transactions-heading" className="text-base font-semibold">
              <Trans>Transactions</Trans>
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              <Trans>Most recent first</Trans>
            </p>
          </div>
          <ExpenseCategoryFilter vehicleId={vehicle.id} />
        </div>
        {table}
      </section>
      {children}
    </main>
  );
}
