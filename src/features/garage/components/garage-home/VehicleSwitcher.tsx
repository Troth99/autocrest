import VehicleCard from "@/features/garage/components/garage-home/VehicleCard";
import VehicleSelect from "@/features/garage/components/garage-home/VehicleSelect";
import GarageOverview from "@/features/garage/components/garage-home/GarageOverview";
import { GarageSearch } from "@/features/garage/components/garrage-header/GarageHeaderTools";
import { CarFront } from "lucide-react";
import AddVehicleButton from "@/features/garage/components/garage-home/AddVehicleButton";
import Link from "next/link";
import type { Vehicle } from "@/features/garage/types/vehicle";

type Props = {
  vehicles: Vehicle[];
  photos: {
    urls: Record<string, string>;
    error: string | null;
  };
  query?: string;
  selectedVehicleId?: string;
};
export default function VehicleSwitcher({
  vehicles,
  photos,
  query = "",
  selectedVehicleId,
}: Props) {

  const matchingVehicles = vehicles.filter((vehicle) =>
    [vehicle.make, vehicle.model, vehicle.nickname, vehicle.plate]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase()
      .includes(query.toLocaleLowerCase()),
  );
  const primaryVehicle = matchingVehicles.find((vehicle) => vehicle.isPrimary);
  const defaultVehicle = primaryVehicle ? primaryVehicle : matchingVehicles[0];
  
  const matchingVehicle = matchingVehicles.find((vehicle) => vehicle.id === selectedVehicleId);
  const selectedVehicle = matchingVehicle ? matchingVehicle : defaultVehicle;

  const orderedVehicles = [...matchingVehicles].sort(
    (first, second) => Number(second.isPrimary) - Number(first.isPrimary),
  );

  return (
    <>
      <div className="mb-6 xl:mr-86">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 flex-wrap items-center gap-3 sm:gap-4">
            <h1 className="page-title">My Garage</h1>
            {selectedVehicle && (
              <VehicleSelect
                vehicles={orderedVehicles}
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
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0" aria-labelledby="vehicles-heading">
          <div className="mb-6">
            <GarageSearch />
          </div>
          {query && (
            <div className="garage-search-summary">
              <p className="text-muted">
                {matchingVehicles.length} results for{" "}
                <span className="font-medium text-text-primary">“{query}”</span>
              </p>
              <Link
                href="/garrage"
                className="font-semibold text-info hover:text-info-strong"
              >
                Clear search
              </Link>
            </div>
          )}
          <div className="sr-only">
            <h2 id="vehicles-heading" className="sr-only">
              Your vehicles
            </h2>
            <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {vehicles.length} {vehicles.length === 1 ? "vehicle" : "vehicles"}
            </span>
          </div>

          {photos.error && (
            <p role="alert" className="mb-4 text-sm text-muted">
              {photos.error} Refresh to try again.
            </p>
          )}

          {vehicles.length === 0 ? (
            <div className="panel-card px-6 py-14 text-center">
              <CarFront
                className="mx-auto size-12 text-info"
                aria-hidden="true"
              />
              <h3 className="mt-5 text-xl font-semibold text-text-primary">
                Your garage is empty
              </h3>
              <p className="mt-2 section-description">
                Add your first vehicle to keep its details and history together.
              </p>
              <div className="mt-6">
                <AddVehicleButton />
              </div>
            </div>
          ) : matchingVehicles.length === 0 ? (
            <div className="panel-card px-6 py-14 text-center">
              <h3 className="text-xl font-semibold text-text-primary">
                No matching vehicles
              </h3>
              <p className="mt-2 section-description">
                Try a different vehicle name or registration plate.
              </p>
              <Link
                href="/garrage"
                className="mt-5 inline-flex text-sm font-semibold text-info"
              >
                Show all vehicles
              </Link>
            </div>
          ) : selectedVehicle ? (
            <div className="@container mx-auto w-full max-w-170">
              <VehicleCard
                vehicle={selectedVehicle}
                photoUrl={photos.urls[selectedVehicle.id]}
              />
            </div>
          ) : null}
        </section>
        <GarageOverview />
      </div>
    </>
  );
}
