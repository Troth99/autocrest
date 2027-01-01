"use client";

import { useState } from "react";
import Modal from "@/shared/components/Modal/Modal";
import AddService from "./AddServices";

type Props = {
  vehicleId: string;
  title: string;
};

export default function AddServiceModal({ vehicleId, title }: Props) {
  const [isSaving, setIsSaving] = useState(false);

  return (
    <Modal
      isOpen
      title={title}
      disableDismissal={isSaving}
      popupProps={{
        className:
          "modal-position h-dvh w-full max-w-4xl overflow-y-auto bg-background p-4 text-text-primary sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:rounded-2xl sm:border sm:border-line sm:p-6",
        "aria-busy": isSaving,
      }}
    >
      <AddService
        vehicleId={vehicleId} inModal
        onSavingChange={setIsSaving}
      />
    </Modal>
  );
}
