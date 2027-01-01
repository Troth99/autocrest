"use client";

import { Trans, useLingui } from "@lingui/react/macro";
import { useState } from "react";
import { Gauge, X } from "lucide-react";
import { Dialog } from "@base-ui/react/dialog";
import Modal from "@/shared/components/Modal/Modal";
import UpdateMileageForm from "./UpdateMileageForm";

type Props = {
  vehicleId: string;
  currentMileage: number;
  currentRecordedAt: string | null;
};

export default function UpdateMileage({
  vehicleId,
  currentMileage,
  currentRecordedAt,
}: Props) {
  const { t } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  function handleOpenChange(open: boolean) {
    if (!isSaving) setIsOpen(open);
  }

  return (
    <Modal
      disableDismissal={isSaving}
      isOpen={isOpen}
      onOpenChange={handleOpenChange}
      backdropClassName="fixed inset-0 z-50 bg-black/65"
      popupProps={{
        className:
          "modal-position w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] max-w-md overflow-y-auto rounded-2xl border border-line bg-panel p-6 text-text-primary shadow-2xl",
      }}
      trigger={
        <Dialog.Trigger
          type="button"
          className="vehicle-mileage-action cursor-pointer"
        >
          <Gauge className="size-4" aria-hidden="true" />
          <Trans>Update mileage</Trans>
        </Dialog.Trigger>
      }
    >
      <Dialog.Close
        disabled={isSaving}
        aria-label={t`Close mileage form`}
        className="absolute top-4 right-4 cursor-pointer rounded-lg p-2 text-muted hover:bg-info-soft hover:text-text-primary disabled:cursor-not-allowed"
      >
        <X className="size-4" aria-hidden="true" />
      </Dialog.Close>
      <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-info-soft text-info">
        <Gauge className="size-6" aria-hidden="true" />
      </div>
      <Dialog.Title className="pr-8 text-xl font-semibold tracking-tight">
        <Trans>Update mileage</Trans>
      </Dialog.Title>
      <Dialog.Description className="mt-2 text-sm text-muted">
        <Trans>Record your latest odometer reading.</Trans>
      </Dialog.Description>

      {isOpen && (
        <UpdateMileageForm
          vehicleId={vehicleId}
          currentMileage={currentMileage}
          currentRecordedAt={currentRecordedAt}
          isSaving={isSaving}
          onSavingChange={setIsSaving}
          onSuccess={() => setIsOpen(false)}
          onCancel={() => handleOpenChange(false)}
        />
      )}
    </Modal>
  );
}
