import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Trans } from "@lingui/react/macro";
import { t } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Cog } from "lucide-react";
import type { Vehicle } from "@/features/garage/types/vehicle";

export default async function VehicleSpecifications({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  const i18n = await initLingui();
  const specs = [
    [t(i18n)`Make`, vehicle.make],
    [t(i18n)`Model`, vehicle.model],
    [t(i18n)`Year`, vehicle.manufactureYear],
    [t(i18n)`Variant`, vehicle.trim],
    [t(i18n)`Nickname`, vehicle.nickname],
    [t(i18n)`Fuel type`, vehicle.fuelType ? getVehicleDetailsMessage(vehicle.fuelType, i18n) : null],
    [t(i18n)`Transmission`, vehicle.transmission ? getVehicleDetailsMessage(vehicle.transmission, i18n) : null],
    [t(i18n)`Drivetrain`, vehicle.drivetrain?.toUpperCase()],
    [
      t(i18n)`Engine capacity`,
      vehicle.engineCc != null
        ? `${vehicle.engineCc.toLocaleString(i18n.locale)} cc`
        : null,
    ],
    [t(i18n)`Power`, vehicle.powerHp != null ? `${vehicle.powerHp} hp` : null],
    [t(i18n)`Emissions standard`, vehicle.euroStandard ? getVehicleDetailsMessage(vehicle.euroStandard, i18n) : null],
    [t(i18n)`Colour`, vehicle.colour],
    [t(i18n)`Seats`, vehicle.seats],
  ] as const;
  return (
    <section className="section-card">
      <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold tracking-tight">
        <Cog className="size-5 text-info" aria-hidden="true" /> <Trans>Specifications</Trans>
      </h2>
      <dl className="divide-y divide-line">
        {specs.map(([label, value]) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 py-2.5 text-sm"
          >
            <dt className="text-muted">{label}</dt>
            <dd className="wrap-break-word font-medium capitalize">
              {value == null || value === "" ? t(i18n)`Not provided` : String(value)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
