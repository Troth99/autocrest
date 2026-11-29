import GaragePage from "@/features/garage/GaragePage";
import { getVehicles } from "@/features/garage/services/vehicles.service";

export default async function GarageRoute({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; vehicle?: string | string[] }>;
}) {
  const { q, vehicle } = await searchParams;
  const vehicles = await getVehicles();

  return (
    <GaragePage
      vehicles={vehicles}
      query={typeof q === "string" ? q.trim().slice(0, 100) : ""}
      selectedVehicleId={typeof vehicle === "string" ? vehicle : undefined}
    />
  );
}
