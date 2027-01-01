"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Trans, useLingui } from "@lingui/react/macro";
import { Trash2 } from "lucide-react";
import { deleteUserAccount } from "@/features/auth/actions/auth.actions";
import Modal from "@/shared/components/Modal/Modal";
import { Button } from "@/shared/components/ui/button";
import DeleteAccountButton from "@/features/profile/components/DeleteAccountButton";

export default function DeleteAccountDialog() {
  const { t } = useLingui();
  const router = useRouter();
  const confirmationId = useId();
  const [open, setOpen] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const isDeletingRef = useRef(false);

  function handleOpenChange(nextOpen: boolean) {
    if (isDeletingRef.current) return;
    setConfirmation("");
    setError("");
    setOpen(nextOpen);
  }

  async function handleDelete() {
    if (isDeletingRef.current || confirmation !== "delete") return;
    isDeletingRef.current = true;
    setIsDeleting(true);
    setError("");

    try {
      const result = await deleteUserAccount(confirmation);
      if (result.status !== "deleted") {
        setError(
          result.status === "cleanup_pending"
            ? t`Account deletion is incomplete or could not be confirmed. Some files may already have been permanently removed. Please retry.`
            : t`Account deletion could not be started. Please verify your session and try again.`,
        );
        return;
      }
      router.replace("/login");
      router.refresh();
    } catch {
      setError(
        t`Account deletion is incomplete or could not be confirmed. Some files may already have been permanently removed. Please retry.`,
      );
    } finally {
      isDeletingRef.current = false;
      setIsDeleting(false);
    }
  }

  return (
    <Modal
      disableDismissal={isDeleting}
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
          Your entire profile data will be gone. Are you sure you want to delete
          your account?
        </Trans>
      </Dialog.Description>

      <form action={handleDelete}>
        <div className="mt-5 grid gap-2">
          <label htmlFor={confirmationId} className="field-label">
            <Trans>Type delete to confirm.</Trans>
          </label>
          <input
            id={confirmationId}
            className="native-input h-10"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            disabled={isDeleting}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="delete"
          />
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <Dialog.Close
            render={<Button type="button" variant="outline" />}
            disabled={isDeleting}
            className="cursor-pointer"
          >
            <Trans>Cancel</Trans>
          </Dialog.Close>
          <DeleteAccountButton isConfirmed={confirmation === "delete"} />
        </div>
      </form>
    </Modal>
  );
}
