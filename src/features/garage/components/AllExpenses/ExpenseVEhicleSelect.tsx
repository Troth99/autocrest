"use client";

import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  vehicles: {
    id: string;
    name: string;
    plate: string;
  }[];
  selectedVehicleId: string;
};

export default function ExpenseVehicleSelect({
  vehicles,
  selectedVehicleId,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <div className="form-field min-w-0 flex-1 sm:max-w-sm">
      <label
        htmlFor="expense-vehicle"
        className="text-xs font-semibold uppercase tracking-wide text-info-strong"
      >
        Expenses for
      </label>

      <select
        id="expense-vehicle"
        className="form-select h-11 border-info-border bg-panel font-medium text-text-primary shadow-sm"
        value={selectedVehicleId}
        onChange={(event) => {
          const params = new URLSearchParams(searchParams.toString());
          params.set("vehicle", event.target.value);
          router.replace(`/expenses?${params.toString()}`, {
            scroll: false,
          });
        }}
      >
        {vehicles.map((vehicle) => (
          <option key={vehicle.id} value={vehicle.id}>
            {vehicle.name}
            {vehicle.plate ? ` · ${vehicle.plate}` : ""}
          </option>
        ))}
      </select>
    </div>
  );
}