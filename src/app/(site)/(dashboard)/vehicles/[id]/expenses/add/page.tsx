import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { getVehicleById } from "@/features/garage/actions/vehicles.actions";
import { notFound } from "next/navigation";
import AddExpense from "@/features/garage/components/vehicle-details/components/add-expense/AddExpense";
import { getExpenseReturnHref } from "@/features/garage/utils/expense-filter-params";

export default async function AddExpensePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await initLingui();
  const { id } = await params;
  const vehicle = await getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  return (
    <main className="mx-auto w-full min-w-0 max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-text-primary">
          <Trans>Add expense</Trans>
        </h1>
      </header>
      <div className="section-card min-w-0">
        <AddExpense
          vehicleId={vehicle.id}
          returnHref={getExpenseReturnHref(vehicle.id, await searchParams)}
        />
      </div>
    </main>
  );
}
