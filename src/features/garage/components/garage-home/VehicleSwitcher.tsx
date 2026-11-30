import VehicleCard from "@/features/garage/components/garage-home/VehicleCard";
import { getVehiclePhotoUrls } from "@/features/garage/services/vehicle-photo.service";
import type { Vehicle } from "@/features/garage/types/vehicle";

type Props = {
  vehicle: Vehicle;
};

export default async function VehicleSwitcher({ vehicle }: Props) {
  const photos = await getVehiclePhotoUrls([vehicle.id]);
  const photoUrl = photos.urls[vehicle.id];

  return (
    <div className="@container w-full" data-vehicle-card>
      {photos.error && (
        <p role="alert" className="mb-4 text-sm text-muted">
          {photos.error} Refresh to try again.
        </p>
      )}
      <VehicleCard vehicle={vehicle} photoUrl={photoUrl} photoSrcSet={photos.srcSets[vehicle.id]} />
    </div>
  );
}
