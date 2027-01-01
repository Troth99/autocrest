"use client";

import { getVehicleDetailsError } from "@/features/garage/utils/getVehicleDetailsMessage";

import { Trans, useLingui } from "@lingui/react/macro";

import { Dialog } from "@base-ui/react/dialog";
import Modal from "@/shared/components/Modal/Modal";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteVehicle } from "@/features/garage/actions/vehicles.actions";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicleId: string;
};

export default function DeleteVehicleDialog({
  open,
  onOpenChange,
  vehicleId,
}: Props) {
  const { t, i18n } = useLingui();
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    if (isDeleting) return;

    setIsDeleting(true);
    setError(null);

    try {
      const result = await deleteVehicle(vehicleId);
      if (result.error !== null) throw new Error(result.error);
      router.replace("/garrage");
      router.refresh();
    } catch (error) {
      setError(
        getVehicleDetailsError(
          error instanceof Error ? error.message : "",
          i18n,
          t`Could not delete the vehicle. Please try again.`,
        ),
      );
      setIsDeleting(false);
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    if (isDeleting) return;

    setError(null);
    onOpenChange(nextOpen);
  }
  return (
    <Modal
      disableDismissal={isDeleting}
      isOpen={open}
      onOpenChange={handleOpenChange}
      backdropClassName="fixed inset-0 z-50 bg-black/65"
      popupProps={{
        className:
          "modal-position w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-panel p-6 text-text-primary shadow-2xl",
      }}
    >
      <Dialog.Title className="text-xl font-semibold">
        <Trans>Delete vehicle?</Trans>
      </Dialog.Title>

      <Dialog.Description className="mt-3 text-sm text-muted">
        <Trans>
          This vehicle and its photos will be permanently deleted. This action
          cannot be undone.
        </Trans>
      </Dialog.Description>

      {error && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <Dialog.Close
          disabled={isDeleting}
          className="button-base button-secondary px-4 py-2 disabled:opacity-50"
        >
          <Trans>Cancel</Trans>
        </Dialog.Close>

        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="button-base cursor-pointer bg-destructive px-4 py-2 text-white disabled:cursor-wait disabled:opacity-50"
        >
          {isDeleting ? t`Deleting...` : t`Delete permanently`}
        </button>
      </div>
    </Modal>
  );
}
