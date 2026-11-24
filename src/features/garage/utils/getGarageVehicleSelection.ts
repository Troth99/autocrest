import type { Vehicle } from "@/features/garage/types/vehicle";

export function getGarageVehicleSelection(
  vehicles: Vehicle[],
  query: string,
  selectedVehicleId?: string,
) {
  const matchingVehicles = vehicles.filter((vehicle) =>
    [vehicle.make, vehicle.model, vehicle.nickname, vehicle.plate]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase()
      .includes(query.toLocaleLowerCase()),
  );
  const primaryVehicle = matchingVehicles.find((vehicle) => vehicle.isPrimary);
  const defaultVehicle = primaryVehicle ? primaryVehicle : matchingVehicles[0];
  const matchingVehicle = matchingVehicles.find(
    (vehicle) => vehicle.id === selectedVehicleId,
  );
  const selectedVehicle = matchingVehicle ? matchingVehicle : defaultVehicle;
  const orderedVehicles = [...matchingVehicles].sort(
    (first, second) => Number(second.isPrimary) - Number(first.isPrimary),
  );

  return { matchingVehicles, orderedVehicles, selectedVehicle };
}
