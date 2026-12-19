import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Cog } from "lucide-react";
import type { Vehicle } from "@/features/garage/types/vehicle";

export default async function VehicleSpecifications({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);

  const specs = [
    [t(msg`Make`), vehicle.make],
    [t(msg`Model`), vehicle.model],
    [t(msg`Year`), vehicle.manufactureYear],
    [t(msg`Variant`), vehicle.trim],
    [t(msg`Nickname`), vehicle.nickname],
    [
      t(msg`Fuel type`),
      vehicle.fuelType
        ? getVehicleDetailsMessage(vehicle.fuelType, i18n)
        : null,
    ],
    [
      t(msg`Transmission`),
      vehicle.transmission
        ? getVehicleDetailsMessage(vehicle.transmission, i18n)
        : null,
    ],
    [t(msg`Drivetrain`), vehicle.drivetrain?.toUpperCase()],
    [
      t(msg`Engine capacity`),
      vehicle.engineCc != null
        ? `${vehicle.engineCc.toLocaleString(i18n.locale)} cc`
        : null,
    ],
    [t(msg`Power`), vehicle.powerHp != null ? `${vehicle.powerHp} hp` : null],
    [
      t(msg`Emissions standard`),
      vehicle.euroStandard
        ? getVehicleDetailsMessage(vehicle.euroStandard, i18n)
        : null,
    ],
    [t(msg`Colour`), vehicle.colour],
    [t(msg`Seats`), vehicle.seats],
  ] as const;

  return (
    <section className="section-card">
      <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold tracking-tight">
        <Cog className="size-5 text-info" aria-hidden="true" />{" "}
        <Trans>Specifications</Trans>
      </h2>
      <dl className="divide-y divide-line">
        {specs.map(([label, value]) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 py-2.5 text-sm"
          >
            <dt className="text-muted">{label}</dt>
            <dd className="wrap-break-word font-medium capitalize">
              {value == null || value === ""
                ? t(msg`Not provided`)
                : String(value)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
