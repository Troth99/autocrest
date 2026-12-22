import { Trans, useLingui } from "@lingui/react/macro";

import type { ReactNode, RefObject } from "react";
import { LockKeyhole } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import DisableTwoFactor from "@/features/profile/components/two-factor/DisableTwoFactor";

export type TwoFactorStatus = "loading" | "enabled" | "disabled" | "error";

type Props = {
  status: TwoFactorStatus;
  busy: boolean;
  error: string;
  inputId: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onEnable: () => Promise<void>;
  onRemoved: (stillEnabled: boolean) => void;
  children: ReactNode;
};

export default function TwoFactorStatusCard({
  status,
  busy,
  error,
  inputId,
  triggerRef,
  onEnable,
  onRemoved,
  children,
}: Props) {
  const { t } = useLingui();
  return (
    <div
      className="flex min-w-0 flex-col rounded-2xl border border-line bg-input/45 p-4"
      aria-busy={busy || status === "loading"}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span
          className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${status === "enabled" ? "bg-accent/10 text-accent-text" : "bg-info-soft text-info"}`}
        >
          <LockKeyhole className="size-4" />
        </span>
        <div className="min-w-0 wrap-break-word">
          <p className="text-sm font-semibold text-text-primary">
            <Trans>Two-factor authentication</Trans>
          </p>
          <p className="mt-1 field-description" role="status">
            {status === "loading"
              ? t`Checking status…`
              : status === "enabled"
                ? t`Enabled · Authenticator app`
                : status === "error"
                  ? t`Status unavailable`
                  : t`Add protection with an authenticator app.`}
          </p>
        </div>
      </div>
      {status === "disabled" && (
        <Button
          ref={triggerRef}
          type="button"
          className="mt-4 h-auto min-h-8 max-w-full cursor-pointer self-center whitespace-normal py-1.5 text-center"
          disabled={busy}
          onClick={onEnable}
        >
          {busy ? t`Preparing…` : t`Enable 2FA`}
        </Button>
      )}
      {status === "enabled" && <DisableTwoFactor onRemoved={onRemoved} />}
      {children}
      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="mt-3 text-xs leading-5 text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
