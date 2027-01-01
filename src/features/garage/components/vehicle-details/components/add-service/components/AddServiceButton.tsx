"use client";

import { useLingui } from "@lingui/react/macro";

import { useFormStatus } from "react-dom";

export default function AddServiceButton({ isSaving = false }: { isSaving?: boolean }) {
  const { t } = useLingui();
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending || isSaving}
      className="button-base button-primary px-5 py-2.5 cursor-pointer disabled:cursor-not-allowed"
    >
      {pending || isSaving ? t`Saving...` : t`Save service`}
    </button>
  );
}
