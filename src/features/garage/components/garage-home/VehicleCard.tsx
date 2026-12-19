import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import Link from "next/link";
import {
  ArrowUpRight,
  CarFront,
  Check,
  Cog,
  Fuel,
  Gauge,
  Settings2,
} from "lucide-react";
import type { Vehicle } from "@/features/garage/types/vehicle";

type Props = {
  vehicle: Vehicle;
  photoUrl?: string | null;
  photoSrcSet?: string;
};

export default async function VehicleCard({
  vehicle,
  photoUrl,
  photoSrcSet,
}: Props) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const name = `${vehicle.make} ${vehicle.model}`;
  const details = [vehicle.manufactureYear, vehicle.trim]
    .filter((value) => value != null && value !== "")
    .join(" · ");

  return (
    <article className="garage-vehicle-card grid w-full min-w-0 overflow-hidden @min-[44rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div
        className={`relative aspect-16/10 overflow-hidden border-b border-line @min-[44rem]:aspect-auto @min-[44rem]:min-h-104 @min-[44rem]:border-r @min-[44rem]:border-b-0 ${photoUrl ? "bg-background" : "garage-vehicle-placeholder"}`}
      >
        {photoUrl ? (
          // Use the responsive files prepared during upload instead of a runtime optimiser.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photoUrl}
            alt={name}
            loading="eager"
            fetchPriority="high"
            srcSet={photoSrcSet}
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, calc(100vw - 32px)"
            className="absolute inset-0 size-full object-contain"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-info">
            <CarFront
              className="garage-car-motion size-16 stroke-[1.25]"
              aria-hidden="true"
            />
            <span className="detail-label">
              <Trans>No photo added</Trans>
            </span>
          </div>
        )}
        {vehicle.isPrimary && (
          <span className="vehicle-card-primary">
            <Check className="size-3.5" aria-hidden="true" />{" "}
            <Trans>Primary</Trans>
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-col p-6 @min-[44rem]:p-7 @min-[56rem]:p-8">
        <p className="detail-label mb-3 uppercase tracking-widest">
          <Trans>Your vehicle</Trans>
        </p>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="min-w-0 wrap-break-word text-3xl font-semibold tracking-tight text-text-primary">
            {name}
          </h3>
          {vehicle.plate && (
            <span className="shrink-0 rounded-lg border border-line px-2.5 py-1 text-xs font-semibold text-text-secondary">
              {vehicle.plate}
            </span>
          )}
        </div>
        {details && (
          <p className="mt-3 text-sm leading-6 capitalize text-muted">
            {details}
          </p>
        )}
        {vehicle.transmission && (
          <p className="mt-1 text-sm capitalize text-muted">
            {getVehicleDetailsMessage(vehicle.transmission, i18n)}
          </p>
        )}

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6">
          <div className="vehicle-card-stat">
            <Gauge className="vehicle-card-stat-icon" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="detail-label">
                <Trans>Mileage</Trans>
              </dt>
              <dd className="vehicle-card-stat-value">
                {vehicle.mileageKm.toLocaleString(i18n.locale)} km
              </dd>
            </div>
          </div>
          <div className="vehicle-card-stat">
            <Fuel className="vehicle-card-stat-icon" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="detail-label">
                <Trans>Fuel</Trans>
              </dt>
              <dd className="vehicle-card-stat-value">
                {getVehicleDetailsMessage(
                  vehicle.fuelType || "Not provided",
                  i18n,
                )}
              </dd>
            </div>
          </div>
          <div className="vehicle-card-stat">
            <Cog className="vehicle-card-stat-icon" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="detail-label">
                <Trans>Power</Trans>
              </dt>
              <dd className="vehicle-card-stat-value">
                {vehicle.powerHp !== null
                  ? t(msg`${vehicle.powerHp} hp`)
                  : t(msg`Not provided`)}
              </dd>
            </div>
          </div>
          <div className="vehicle-card-stat">
            <Settings2 className="vehicle-card-stat-icon" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="detail-label">
                <Trans>Engine</Trans>
              </dt>
              <dd className="vehicle-card-stat-value">
                {vehicle.engineCc !== null
                  ? t(msg`${vehicle.engineCc.toLocaleString(i18n.locale)} cc`)
                  : t(msg`Not provided`)}
              </dd>
            </div>
          </div>
        </dl>
        <div className="mt-auto pt-7">
          <Link
            href={`/vehicles/${vehicle.id}`}
            className="button-base button-primary flex w-full items-center justify-between px-5 py-3.5 text-sm"
          >
            <span>
              <Trans>View details</Trans>
            </span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
