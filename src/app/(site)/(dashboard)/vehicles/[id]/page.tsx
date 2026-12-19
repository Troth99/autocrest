import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import VehicleDetails from "@/features/garage/components/vehicle-details/VehicleDetails";
import { getVehicleById } from "@/features/garage/actions/vehicles.actions";
import { getVehiclePhotoUrls } from "@/features/garage/actions/vehicle-photo.actions";
import { notFound } from "next/navigation";
import { getVehicleReports } from "@/features/garage/actions/vehicle-record.actions";

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await initLingui();
  const { id } = await params;

  const vehicle = await getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  const [photos, vehicleServices] = await Promise.all([
    getVehiclePhotoUrls([vehicle.id]),
    getVehicleReports(vehicle.id),
  ]);

  return (
    <main className="page-shell">
      {photos.error && (
        <p role="alert" className="mb-4 text-sm text-muted">
          <Trans>
            Vehicle photos could not be loaded. Refresh to try again.
          </Trans>
        </p>
      )}
      <VehicleDetails
        vehicle={vehicle}
        photoUrl={photos.urls[vehicle.id] ?? null}
        photoSrcSet={photos.srcSets[vehicle.id]}
        vehicleServices={vehicleServices}
      />
    </main>
  );
}
