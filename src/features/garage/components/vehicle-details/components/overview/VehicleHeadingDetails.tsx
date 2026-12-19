"use client";

import { useOptimistic, type ReactNode } from "react";
import { Trans, useLingui } from "@lingui/react/macro";
import { Star } from "lucide-react";
import { setPrimaryVehicle } from "@/features/garage/actions/vehicles.actions";
import VehicleActionsMenu from "@/features/garage/components/vehicle-details/components/actions/VehicleActionsMenu";

type Props = {
  vehicleId: string;
  name: string;
  isPrimary: boolean;
  vehicleInformation: ReactNode;
  children: ReactNode;
};

export default function VehicleHeadingDetails({
  vehicleId,
  name,
  isPrimary,
  vehicleInformation,
  children,
}: Props) {
  const { t } = useLingui();
  const [optimisticIsPrimary, setOptimisticIsPrimary] = useOptimistic(isPrimary);

  async function setPrimaryAction() {
    setOptimisticIsPrimary(true);
    return await setPrimaryVehicle(vehicleId);
  }

  return (
    <div className="flex min-w-0 flex-col justify-center p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="vehicle-heading-title">{name}</h1>
        {optimisticIsPrimary && (
          <span role="status" className="vehicle-heading-primary">
            <Star className="size-3.5" aria-hidden="true" />{" "}
            <Trans>Primary</Trans>
          </span>
        )}
      </div>
      {children}
      <div
        className="vehicle-heading-actions mt-4"
        role="group"
        aria-label={t`Vehicle actions`}
      >
        {vehicleInformation}
        <VehicleActionsMenu
          vehicleId={vehicleId}
          isPrimary={optimisticIsPrimary}
          setPrimaryAction={setPrimaryAction}
        />
      </div>
    </div>
  );
}
