import VehicleSwitcher from "@/features/garage/components/garage-home/VehicleSwitcher";
import VehicleCardReveal from "@/features/garage/components/garage-home/VehicleCardReveal";
import { Suspense } from "react";
import GarageHeader from "@/features/garage/components/garrage-header/GarageHeader";
import GarageOverview from "@/features/garage/components/garage-home/GarageOverview";
import { GarageSearch } from "@/features/garage/components/garrage-header/GarageHeaderTools";
import AddVehicleButton from "@/features/garage/components/garage-home/AddVehicleButton";
import { getGarageVehicleSelection } from "@/features/garage/utils/getGarageVehicleSelection";
import type { Vehicle } from "@/features/garage/types/vehicle";
import { CarFront } from "lucide-react";
import Link from "next/link";

type Props = {
  vehicles: Vehicle[];
  query?: string;
  selectedVehicleId?: string;
};

export default function GaragePage({ vehicles, query = "", selectedVehicleId }: Props) {
  const { matchingVehicles, orderedVehicles, selectedVehicle } =
    getGarageVehicleSelection(vehicles, query, selectedVehicleId);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-7 pb-20 sm:px-6 sm:pt-8 sm:pb-28">
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <GarageHeader
            vehicles={orderedVehicles}
            selectedVehicle={selectedVehicle}
            query={query}
          />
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
              <VehicleCardReveal key={selectedVehicle.id}>
                <Suspense fallback={null}>
                  <VehicleSwitcher vehicle={selectedVehicle} />
                </Suspense>
              </VehicleCardReveal>
            ) : null}
          </section>
        </div>
        <GarageOverview />
      </div>
    </main>
  );
}
