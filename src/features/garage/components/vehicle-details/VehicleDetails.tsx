import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import VehicleInformationDialog from "./components/information/VehicleInformationDialog";
import VehicleHeading from "./components/overview/VehicleHeading";
import VehicleSpecifications from "./components/information/VehicleSpecifications";
import VehicleRegistration from "./components/information/VehicleRegistration";
import VehicleNotes from "./components/information/VehicleNotes";
import type { Vehicle } from "@/features/garage/types/vehicle";
import type { VehicleServiceRecord } from "@/features/garage/types/vehicle-service-record";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import VehicleServiceHistory from "./components/vehicleHistory/VehicleServiceHistory";

import VehicleReminders from "./components/reminders/VehicleReminders";
import VehicleQuickActions from "./components/actions/VehicleQuickActions";
import VehicleDocuments from "./components/vehicleDocuments/VehicleDocuments";
import VehicleExpenses from "./components/vehicleExpenses/VehicleExpenses";

type Props = {
  vehicle: Vehicle;
  photoUrl?: string | null;
  photoSrcSet?: string;
  vehicleServices: VehicleServiceRecord[];
};

export default async function VehicleDetails({
  vehicle,
  photoUrl,
  photoSrcSet,
  vehicleServices,
}: Props) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <div className="space-y-4">
      <Link
        href="/garrage"
        className="inline-flex items-center gap-2 rounded text-sm font-medium text-text-secondary outline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-focus"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />{" "}
        <Trans>Back to My Garage</Trans>
      </Link>
      <section
        aria-label={t(msg`Vehicle overview`)}
        className="overflow-hidden rounded-xl border border-line bg-panel shadow-sm"
      >
        <VehicleHeading
          vehicle={vehicle}
          photoUrl={photoUrl}
          photoSrcSet={photoSrcSet}
          vehicleInformation={
            <VehicleInformationDialog>
              <div className="grid items-start gap-5 lg:grid-cols-2">
                <VehicleSpecifications vehicle={vehicle} />
                <VehicleRegistration vehicle={vehicle} />
              </div>
              {vehicle.description?.trim() && (
                <VehicleNotes description={vehicle.description} />
              )}
            </VehicleInformationDialog>
          }
        />
      </section>

      <VehicleReminders vehicleServices={vehicleServices} />

      <div className="grid gap-5 lg:grid-cols-2">
        <VehicleServiceHistory
          vehicleId={vehicle.id}
          vehicleServices={vehicleServices}
        />
        <VehicleQuickActions vehicleId={vehicle.id} />
      </div>
      <VehicleExpenses vehicleId={vehicle.id} />
      <VehicleDocuments />
    </div>
  );
}
