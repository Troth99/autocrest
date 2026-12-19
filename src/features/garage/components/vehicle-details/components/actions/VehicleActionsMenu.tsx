"use client";

import { getVehicleDetailsError } from "@/features/garage/utils/getVehicleDetailsMessage";

import { Trans, useLingui } from "@lingui/react/macro";

import { MoreHorizontal, Star, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import DeleteVehicleDialog from "@/features/garage/components/vehicle-details/components/actions/DeleteVehicleDialog";

export default function VehicleActionsMenu({
  vehicleId,
  isPrimary,
  setPrimaryAction,
}: {
  vehicleId: string;
  isPrimary: boolean;
  setPrimaryAction: () => Promise<{ error: string | null }>;
}) {
  const { t, i18n } = useLingui();
  const router = useRouter();
  const [isSaving, startTransition] = useTransition();
  const [primaryError, setPrimaryError] = useState<string | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  function setPrimaryHandler() {
    if (isPrimary || isSaving) return;

    setPrimaryError(null);

    startTransition(async () => {
      try {
        const result = await setPrimaryAction();
        if (result.error !== null) throw new Error(result.error);
        router.refresh();
      } catch (error) {
        setPrimaryError(
          getVehicleDetailsError(
            error instanceof Error ? error.message : "",
            i18n,
            t`Could not set the primary vehicle.`,
          ),
        );
      }
    });
  }

  function handleOpenDelete() {
    setIsDeleteOpen(true);
  }
  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger className="vehicle-detail-action size-10 cursor-pointer border-accent bg-accent/20 p-0 text-text-primary hover:bg-accent/30">
          <MoreHorizontal className="size-5" aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={8}
          className="w-60 rounded-xl p-2"
        >
          <DropdownMenuItem
            disabled={isPrimary || isSaving}
            onClick={setPrimaryHandler}
            className=" cursor-pointer gap-2 px-3 py-2.5"
          >
            <Star className="size-4" aria-hidden="true" />
            {isSaving ? t`Saving...` : t`Set as primary`}
            {isPrimary && !isSaving && (
              <span className="ml-auto text-[10px]">
                <Trans>Already primary</Trans>
              </span>
            )}
          </DropdownMenuItem>

          <DropdownMenuSeparator />
          <DropdownMenuItem
            disabled={isSaving}
            onClick={handleOpenDelete}
            variant="destructive"
            className="cursor-pointer gap-2 px-3 py-2.5"
          >
            <Trash2 className="size-4" aria-hidden="true" />{" "}
            <Trans>Remove vehicle</Trans>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {primaryError && (
        <p role="alert" className="text-sm text-destructive">
          {primaryError}
        </p>
      )}

      <DeleteVehicleDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        vehicleId={vehicleId}
      />
    </>
  );
}
