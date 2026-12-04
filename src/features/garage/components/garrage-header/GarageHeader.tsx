import AddVehicleButton from "@/features/garage/components/garage-home/AddVehicleButton";
import VehicleSelect from "@/features/garage/components/garage-home/VehicleSelect";
import type { Vehicle } from "@/features/garage/types/vehicle";

type Props = {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | undefined;
  query: string;
};

export default function GarageHeader({ vehicles, selectedVehicle, query }: Props) {
  return (
    <header className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 max-w-full flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center">
          <h1 className="page-title">My Garage</h1>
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
        Your vehicles, organised.
      </p>
    </header>
  );
}
