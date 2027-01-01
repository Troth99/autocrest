"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition, type ReactNode } from "react";
import { Trans, useLingui } from "@lingui/react/macro";
import { CarFront } from "lucide-react";
import LoadingSpinner from "@/shared/components/Loader/Loader";

type Props = {
  vehicles: {
    id: string;
    name: string;
    plate: string;
  }[];
  selectedVehicleId: string;
  children: ReactNode;
};

export default function ExpenseVehicleSelect({
  vehicles,
  selectedVehicleId,
  children,
}: Props) {
  const { t } = useLingui();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  return (
    <>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-info-border bg-info-soft px-4 py-4 sm:px-5">
        <span className="vehicle-photo-icon" aria-hidden="true">
          <CarFront className="size-6" />
        </span>
        <div className="form-field min-w-0 flex-1 sm:max-w-sm">
          <label
            htmlFor="expense-vehicle"
            className="text-xs font-semibold uppercase tracking-wide text-info-strong"
          >
            <Trans>Expenses for</Trans>
          </label>

          <select
            id="expense-vehicle"
            className="form-select h-11 border-info-border bg-panel font-medium text-text-primary shadow-sm"
            value={selectedVehicleId}
            disabled={isPending}
            aria-busy={isPending}
            onChange={(event) => {
              const params = new URLSearchParams(searchParams.toString());
              params.set("vehicle", event.target.value);
              startTransition(() => {
                router.replace(`/expenses?${params.toString()}`, {
                  scroll: false,
                });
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
      </div>
      {isPending ? (
        <LoadingSpinner message={t`Loading expenses...`} />
      ) : children}
    </>
  );
}
