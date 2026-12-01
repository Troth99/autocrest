import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { VehicleServiceRecord } from "@/features/garage/types/vehicle-service-record";
import VehicleActivity from "./VehicleActivity";

type Props = {
  vehicleId: string;
  vehicleServices: VehicleServiceRecord[];
};

export default function VehicleServiceHistory({
  vehicleId,
  vehicleServices,
}: Props) {
  return (
    <section
      aria-labelledby="vehicle-history-heading"
      className="section-card h-full min-w-0"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="vehicle-history-heading" className="text-lg font-semibold">
          Service history
        </h2>
        <Link
          href={`/vehicles/${vehicleId}/maintenance/add-record`}
          prefetch={true}
          className="button-base button-primary gap-2 rounded-md px-3 py-2 text-sm"
        >
          Add service record <ChevronRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
      <VehicleActivity vehicleServices={vehicleServices.slice(0, 2)} />
      {vehicleServices.length > 2 && (
        <details className="mt-3 border-t border-line pt-3">
          <summary className="cursor-pointer rounded text-sm font-medium text-accent outline-offset-4 focus-visible:outline-2 focus-visible:outline-focus">
            View all services ({vehicleServices.length})
          </summary>
          <VehicleActivity vehicleServices={vehicleServices.slice(2)} />
        </details>
      )}
    </section>
  );
}
