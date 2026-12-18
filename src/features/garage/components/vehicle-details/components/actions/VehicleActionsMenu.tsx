"use client";

import { getVehicleDetailsError } from "@/features/garage/utils/getVehicleDetailsMessage";

import { Trans, useLingui } from "@lingui/react/macro";

import {
  Download,
  LoaderCircle,
  MoreHorizontal,
  Star,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import {
  getVehicleById,
  setPrimaryVehicle,
} from "@/features/garage/services/vehicles.service";
import { downloadVehicleReport } from "@/features/garage/components/vehicle-report/download-vehicle-report";
import { useState } from "react";
import DeleteVehicleDialog from "@/features/garage/components/vehicle-details/components/actions/DeleteVehicleDialog";

export default function VehicleActionsMenu({
  vehicleId,
  isPrimary,
}: {
  vehicleId: string;
  isPrimary: boolean;
}) {
  const { t, i18n } = useLingui();
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  async function setPrimaryHandler() {
    if (isPrimary || isSaving) return;

    setIsSaving(true);
    setExportError(null);

    try {
      const result = await setPrimaryVehicle(vehicleId);
      if (result.error !== null) throw new Error(result.error);
      router.refresh();
    } catch (error) {
      setExportError(
        getVehicleDetailsError(error instanceof Error ? error.message : "", i18n, t`Could not set the primary vehicle.`),
      );
    } finally {
      setIsSaving(false);
    }
  }

  const exportHandler = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportError(null);
    try {
      // Fetch the latest saved details with the existing ownership check.
      const vehicle = await getVehicleById(vehicleId);

      if (!vehicle) throw new Error("Vehicle not found.");
      await downloadVehicleReport(vehicle, i18n);
    } catch {
      setExportError(t`Could not download the report. Please try again.`);
    } finally {
      setIsExporting(false);
    }
  };

  function handleOpenDelete() {
    setIsDeleteOpen(true);
  }
  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          aria-label={isExporting ? t`Generating PDF` : t`More vehicle actions`}
          aria-busy={isExporting}
          className="vehicle-detail-action size-10 cursor-pointer border-accent bg-accent/20 p-0 text-text-primary hover:bg-accent/30"
        >
          {isExporting ? (
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            <MoreHorizontal className="size-5" aria-hidden="true" />
          )}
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
            {isPrimary && (
              <span className="ml-auto text-[10px]"><Trans>Already primary</Trans></span>
            )}
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={exportHandler}
            disabled={isExporting}
            className="cursor-pointer gap-2 px-3 py-2.5"
          >
            <Download className="size-4" aria-hidden="true" />{" "}
            {isExporting ? t`Generating PDF...` : t`Download vehicle report`}
          </DropdownMenuItem>

          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleOpenDelete}
            variant="destructive"
            className="cursor-pointer gap-2 px-3 py-2.5"
          >
            <Trash2 className="size-4" aria-hidden="true" /> <Trans>Remove vehicle</Trans>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {isExporting && (
        <p role="status" className="sr-only">
          <Trans>Generating PDF...</Trans>
        </p>
      )}

      {exportError && (
        <p role="alert" className="text-sm text-destructive">
          {exportError}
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
