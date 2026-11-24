import VehicleCard from "@/features/garage/components/garage-home/VehicleCard";
import type { Vehicle } from "@/features/garage/types/vehicle";

type Props = {
  vehicle: Vehicle;
  photoUrl?: string;
};

export default function VehicleSwitcher({ vehicle, photoUrl }: Props) {
  return (
    <div className="@container w-full">
      <VehicleCard vehicle={vehicle} photoUrl={photoUrl} />
    </div>
  );
}
