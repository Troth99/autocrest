"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Trans, useLingui } from "@lingui/react/macro";
import { Trash2 } from "lucide-react";
import { deleteUserAccount } from "@/features/auth/actions/auth.actions";
import Modal from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/ui/button";

export default function DeleteAccountDialog() {
  const { t } = useLingui();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const isDeletingRef = useRef(false);

  function handleOpenChange(nextOpen: boolean) {

    if (isDeletingRef.current) return;
    setError("");
    setOpen(nextOpen);
  }

  async function handleDelete() {
    if (isDeletingRef.current) return;
    isDeletingRef.current = true;
    setIsDeleting(true);
    setError("");

    try {
      await deleteUserAccount();
      router.replace("/login");
      router.refresh();
    } catch {
      setError(t`Could not delete your account. Please try again.`);
      isDeletingRef.current = false;
      setIsDeleting(false);
    }
  }

  return (
    <Modal
      isOpen={open}
      onOpenChange={handleOpenChange}
      disablePointerDismissal={isDeleting}
      trigger={
        <Dialog.Trigger
          render={
            <Button
              variant="destructive"
              size="lg"
              className="rounded-full px-4 cursor-pointer"
            />
          }
        >
          <Trash2 aria-hidden="true" />
          <Trans>Delete account</Trans>
        </Dialog.Trigger>
      }
      popupProps={{
        className:
          "modal-position w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] max-w-md overflow-y-auto rounded-2xl border border-line bg-panel p-6 text-text-primary shadow-2xl",
        "aria-busy": isDeleting,
      }}
    >
      <Dialog.Title className="text-xl font-semibold">
        <Trans>Delete your account?</Trans>
      </Dialog.Title>
      <Dialog.Description className="mt-3 text-sm text-muted">
        <Trans>
          Your profile, vehicles, service history, expenses, and uploaded photos
          will be permanently deleted. This action cannot be undone.
        </Trans>
      </Dialog.Description>

      {error && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <Dialog.Close
          render={<Button variant="outline" />}
          disabled={isDeleting}
          className="cursor-pointer"
        >
          <Trans>Cancel</Trans>
        </Dialog.Close>
        <Button
          variant="destructive"
          disabled={isDeleting}
          onClick={handleDelete}
          className="cursor-pointer"
        >
          {isDeleting ? t`Deleting...` : t`Delete permanently`}
        </Button>
      </div>
    </Modal>
  );
}
