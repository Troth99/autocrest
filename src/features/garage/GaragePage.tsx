import VehicleSwitcher from "@/features/garage/components/garage-home/VehicleSwitcher";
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

export default function GaragePage({ vehicles, photos, query, selectedVehicleId }: Props) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 sm:py-8">
      <VehicleSwitcher
        vehicles={vehicles}
        photos={photos}
        query={query}
        selectedVehicleId={selectedVehicleId}
      />
    </main>
  );
}
