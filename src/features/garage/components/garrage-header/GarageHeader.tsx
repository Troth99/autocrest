import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import AddVehicleButton from "@/features/garage/components/garage-home/AddVehicleButton";
import VehicleSelect from "@/features/garage/components/garage-home/VehicleSelect";
import type { Vehicle } from "@/features/garage/types/vehicle";

type Props = {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | undefined;
  query: string;
};

export default async function GarageHeader({
  vehicles,
  selectedVehicle,
  query,
}: Props) {
  await initLingui();
  return (
    <header className="mb-6">
      <div className="flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
        <div className="flex min-w-0 max-w-full flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center">
          <h1 className="page-title">
            <Trans>My Garage</Trans>
          </h1>
          {selectedVehicle && (
            <VehicleSelect
              vehicles={vehicles}
              selectedVehicle={selectedVehicle}
              query={query}
            />
          )}
        </div>
        <AddVehicleButton />
      </div>
      <p className="mt-3 section-description sm:text-base">
        <Trans>Your vehicles, organised.</Trans>
      </p>
    </header>
  );
}
