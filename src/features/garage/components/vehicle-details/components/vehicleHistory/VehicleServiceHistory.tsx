import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { VehicleServiceRecord } from "@/features/garage/types/vehicle-service-record";
import VehicleActivity from "./VehicleActivity";

type Props = {
  vehicleId: string;
  vehicleServices: VehicleServiceRecord[];
};

export default async function VehicleServiceHistory({
  vehicleId,
  vehicleServices,
}: Props) {
  await initLingui();
  return (
    <section
      aria-labelledby="vehicle-history-heading"
      className="section-card h-full min-w-0"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="vehicle-history-heading" className="text-lg font-semibold">
          <Trans>Service history</Trans>
        </h2>
        <Link
          href={`/vehicles/${vehicleId}/maintenance/add-record`}
          prefetch={true}
          className="button-base button-primary gap-2 rounded-md px-3 py-2 text-sm"
        >
          <Trans>Add service record</Trans>{" "}
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
      <VehicleActivity vehicleServices={vehicleServices.slice(0, 2)} />
      <div className="mt-3 border-t border-line pt-3">
        <Link
          href={`/vehicles/${vehicleId}/maintenance/service-history`}
          scroll={false}
          className="button-base w-full gap-2 bg-accent/15 px-4 py-3.5 text-sm text-accent ring-1 ring-accent/40 ring-inset hover:bg-accent/25 hover:ring-accent"
        >
          <Trans>View all service history ({vehicleServices.length})</Trans>
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
