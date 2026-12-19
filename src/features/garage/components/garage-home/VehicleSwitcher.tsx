import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import VehicleCard from "@/features/garage/components/garage-home/VehicleCard";
import { getVehiclePhotoUrls } from "@/features/garage/actions/vehicle-photo.actions";
import type { Vehicle } from "@/features/garage/types/vehicle";

type Props = {
  vehicle: Vehicle;
};

export default async function VehicleSwitcher({ vehicle }: Props) {
  await initLingui();
  const photos = await getVehiclePhotoUrls([vehicle.id]);
  const photoUrl = photos.urls[vehicle.id];

  return (
    <div className="@container w-full" data-vehicle-card>
      {photos.error && (
        <p role="alert" className="mb-4 text-sm text-muted">
          <Trans>
            Vehicle photos could not be loaded. Refresh to try again.
          </Trans>
        </p>
      )}
      <VehicleCard
        vehicle={vehicle}
        photoUrl={photoUrl}
        photoSrcSet={photos.srcSets[vehicle.id]}
      />
    </div>
  );
}
