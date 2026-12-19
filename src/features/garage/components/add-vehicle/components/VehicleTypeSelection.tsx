//this component is used to select the vehicle type in the add vehicle form

import Link from "next/link";
import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import type { VehicleType } from "@/features/garage/types/vehicle";
import type { MessageDescriptor } from "@lingui/core";

const vehicleOptions: { value: VehicleType; label: MessageDescriptor }[] = [
  { value: "car", label: msg`Car` },
  { value: "motorcycle", label: msg`Motorcycle` },
  { value: "atv", label: msg`ATV` },
  { value: "van", label: msg`Van` },
  { value: "truck", label: msg`Truck` },
  { value: "camper", label: msg`Camper` },
  { value: "trailer", label: msg`Trailer` },
  { value: "other", label: msg`Other` },
];

export default async function VehicleTypeSelection() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/garrage"
        className="text-sm font-medium text-muted hover:text-text-primary"
      >
        <Trans>Back to my garage</Trans>
      </Link>

      <header className="my-6">
        <span className="eyebrow">
          <Trans>ADD A VEHICLE</Trans>
        </span>
        <h1 className="mt-3 text-3xl font-semibold text-text-primary">
          <Trans>What vehicle are you adding?</Trans>
        </h1>
        <p className="mt-2 section-description">
          <Trans>Choose a type to open the appropriate form.</Trans>
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {vehicleOptions.map(({ value, label }) =>
          value === "car" ? (
            <Link
              key={value}
              href={`/vehicles/add-vehicle?type=${value}`}
              className="content-card rounded-2xl p-5 font-medium text-text-primary hover:bg-info-soft"
            >
              {t(label)}
            </Link>
          ) : (
            <div
              key={value}
              className="content-card flex items-center justify-between rounded-2xl p-5 text-muted"
            >
              <span>{t(label)}</span>
              <span className="text-xs">
                <Trans>Coming soon</Trans>
              </span>
            </div>
          ),
        )}
      </div>
    </main>
  );
}
