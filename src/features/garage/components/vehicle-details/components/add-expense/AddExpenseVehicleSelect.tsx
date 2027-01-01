import Link from "next/link";
import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import type { Vehicle } from "@/features/garage/types/vehicle";

export default async function AddExpenseVehicleSelect({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  await initLingui();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <Link href="/expenses" className="text-sm font-medium text-muted hover:text-text-primary">
        <Trans>All expenses</Trans>
      </Link>
      <header className="my-6">
        <h1 className="page-title"><Trans>Add expense</Trans></h1>
        <p className="mt-2 section-description">
          {vehicles.length > 0
            ? <Trans>Choose a vehicle for this expense.</Trans>
            : <Trans>Add a vehicle before recording an expense.</Trans>}
        </p>
      </header>
      {vehicles.length === 0 ? (
        <Link href="/vehicles/add-vehicle" className="button-base button-primary px-5 py-3">
          <Trans>Add vehicle</Trans>
        </Link>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {vehicles.map((vehicle) => (
            <Link
              key={vehicle.id}
              href={`/vehicles/${vehicle.id}/expenses/add?from=expenses`}
              className="content-card rounded-2xl p-5 text-text-primary hover:bg-info-soft"
            >
              <span className="block font-medium">{vehicle.make} {vehicle.model}</span>
              {vehicle.plate && <span className="mt-1 block text-sm text-muted">{vehicle.plate}</span>}
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
