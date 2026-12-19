import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CarFront,
  Fuel,
  Gauge,
  Plus,
  Settings2,
  Star,
} from "lucide-react";
import type { Vehicle } from "@/features/garage/types/vehicle";
import VehiclePlate from "./VehiclePlate";
import VehicleActionsMenu from "../actions/VehicleActionsMenu";
import VehiclePhotoUpload from "./VehiclePhotoUpload";
import UpdateMileage from "../mileage/UpdateMileage";

type Props = {
  vehicle: Vehicle;
  photoUrl?: string | null;
  photoSrcSet?: string;
  vehicleInformation: ReactNode;
};

export default async function VehicleHeading({
  vehicle,
  photoUrl,
  photoSrcSet,
  vehicleInformation,
}: Props) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const name = `${vehicle.make} ${vehicle.model}`;

  const subtitle = [vehicle.trim, vehicle.nickname]
    .filter((val) => val !== null && val !== "")
    .join(" / ");

  return (
    <div className="grid items-stretch lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="w-full min-w-0 border-b border-line lg:border-r lg:border-b-0">
        <div className="vehicle-heading-photo">
          {photoUrl ? (
            // Sizes are generated during upload, bypassing runtime image optimisation.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photoUrl}
              alt={name}
              srcSet={photoSrcSet}
              sizes="(min-width: 1280px) 593px, (min-width: 1024px) 46vw, calc(100vw - 32px)"
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <>
              <CarFront
                className="size-20 stroke-[1.25] text-info"
                aria-hidden="true"
              />
              <span className="text-xs text-muted">
                <Trans>No photo added</Trans>
              </span>
            </>
          )}
        </div>
        <div className="border-t border-line p-3">
          <VehiclePhotoUpload
            vehicleId={vehicle.id}
            hasPhoto={Boolean(photoUrl)}
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-col justify-center p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="vehicle-heading-title">{name}</h1>
          {vehicle.isPrimary && (
            <span className="vehicle-heading-primary">
              <Star className="size-3.5" aria-hidden="true" />{" "}
              <Trans>Primary</Trans>
            </span>
          )}
        </div>
        {subtitle && (
          <p className="mt-2 text-base text-text-secondary">{subtitle}</p>
        )}
        <dl className="mt-3 flex flex-wrap gap-y-3 text-sm text-text-secondary">
          <div className="flex items-center gap-2 pr-4">
            <dt>
              <span className="sr-only">
                <Trans>Year</Trans>
              </span>
              <CalendarDays className="size-4" aria-hidden="true" />
            </dt>
            <dd>{vehicle.manufactureYear ?? t(msg`Not provided`)}</dd>
          </div>
          <div className="flex items-center gap-2 border-l border-line px-4">
            <dt>
              <span className="sr-only">
                <Trans>Fuel</Trans>
              </span>
              <Fuel className="size-4" aria-hidden="true" />
            </dt>
            <dd className="capitalize">
              {getVehicleDetailsMessage(
                vehicle.fuelType || "Not provided",
                i18n,
              )}
            </dd>
          </div>
          <div className="flex items-center gap-2 border-l border-line px-4">
            <dt>
              <span className="sr-only">
                <Trans>Transmission</Trans>
              </span>
              <Settings2 className="size-4" aria-hidden="true" />
            </dt>
            <dd className="capitalize">
              {getVehicleDetailsMessage(
                vehicle.transmission || "Not provided",
                i18n,
              )}
            </dd>
          </div>
        </dl>
        {vehicle.plate && (
          <div className="mt-3">
            <VehiclePlate
              plate={vehicle.plate}
              countryCode={vehicle.registrationCountryCode}
            />
          </div>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-4">
          <div>
            <p className="sr-only">
              <Trans>Current mileage</Trans>
            </p>
            <p className="flex items-center gap-2 text-lg font-semibold tabular-nums">
              <Gauge className="size-5 text-accent" aria-hidden="true" />
              {vehicle.mileageKm.toLocaleString(i18n.locale)} km
            </p>
            {vehicle.mileageAdjustment && (
              <p
                className="mt-1 text-sm text-text-secondary"
                title={vehicle.mileageAdjustment.reason}
              >
                {vehicle.mileageAdjustment.kind === "replacement"
                  ? t(msg`Odometer replaced`)
                  : t(msg`Mileage corrected`)}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <UpdateMileage
              vehicleId={vehicle.id}
              currentMileage={vehicle.mileageKm}
              currentRecordedAt={vehicle.mileageRecordedAt}
            />
            <Link
              href={`/vehicles/${vehicle.id}/maintenance/add-record`}
              prefetch={true}
              className="button-base button-primary gap-1.5 rounded-md px-3 py-2 text-xs"
            >
              <Plus className="size-4" aria-hidden="true" />
              <Trans>Add service</Trans>
            </Link>
          </div>
        </div>
        <div
          className="vehicle-heading-actions mt-4"
          role="group"
          aria-label={t(msg`Vehicle actions`)}
        >
          {vehicleInformation}
          <VehicleActionsMenu
            vehicleId={vehicle.id}
            isPrimary={vehicle.isPrimary}
          />
        </div>
      </div>
    </div>
  );
}
