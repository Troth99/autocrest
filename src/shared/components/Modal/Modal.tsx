"use client";

import { useLingui } from "@lingui/react/macro";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";

type Props = {
  isOpen: boolean;
  onOpenChange?: ComponentProps<typeof Dialog.Root>["onOpenChange"];
  trigger?: ReactNode;
  disablePointerDismissal?: boolean;
  popupProps?: Omit<ComponentProps<typeof Dialog.Popup>, "children">;
  backdropClassName?: string;
  title?: string;
  children: ReactNode;
  disableDismissal?: boolean;
};

export default function Modal({
  isOpen,
  onOpenChange,
  title,
  children,
  trigger,
  disablePointerDismissal,
  popupProps,
  backdropClassName,
  disableDismissal = false,
}: Props) {
  const { t } = useLingui();
  const router = useRouter();

  function handleOpenChange(open: boolean) {
    if (!open) {
      router.back();
    }
  }

  return (
    <Dialog.Root
      open={isOpen}
      disablePointerDismissal={disableDismissal || disablePointerDismissal}
      onOpenChange={(open, details) => {
        if (!open && disableDismissal) {
          details.cancel();
          return;
        }
        if (onOpenChange) onOpenChange(open, details);
        else handleOpenChange(open);
      }}
    >
      {trigger}
      <Dialog.Portal>
        <Dialog.Backdrop
          className={backdropClassName ?? "fixed inset-0 z-50 bg-black/60"}
        />
        <Dialog.Popup
          className="modal-position w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-slate-900 p-6 text-white"
          {...popupProps}
        >
          {title && (
            <header className="mb-6 flex items-center justify-between gap-4">
              <Dialog.Title className="text-xl font-semibold">
                {title}
              </Dialog.Title>
              <Dialog.Close
                disabled={disableDismissal}
                type="button"
                aria-label={t`Close modal`}
                className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </header>
          )}
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
