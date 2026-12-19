"use client";

import { Trans, useLingui } from "@lingui/react/macro";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { PasswordField } from "@/features/auth/components/PasswordField";
import { resetPassword } from "@/features/auth/services/password-recovery.service";
import { validateResetPassword } from "@/features/auth/validators/password-recovery.validator";
import type { ResetPasswordValues } from "@/features/auth/validators/password-recovery.validator";
import { logoutUser } from "@/features/auth/actions/auth.actions";

export default function ResetPasswordForm() {
  const { t, i18n } = useLingui();
  const inputId = useId();

  const router = useRouter();

  const [signOutError, setSignOutError] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errors, setErrors] = useState<Partial<ResetPasswordValues>>({});
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function finishRecovery() {
    setIsSigningOut(true);
    setSignOutError("");
    try {
      await logoutUser();
      router.replace("/login?password_reset=success");
      router.refresh();
    } catch {
      // The password is already saved; retry only signing out, not the update.
      setSignOutError(
        t`Your password has been reset, but we could not sign you out. Please try again.`,
      );
      setIsSigningOut(false);
    }
  }

  async function resetPasswordHandler(formData: FormData) {
    const values = {
      newPassword: String(formData.get("newPassword") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
    };
    const fieldErrors = validateResetPassword(values, i18n);
    setErrors(fieldErrors);
    setError("");

    if (Object.keys(fieldErrors).length > 0) return;

    setBusy(true);
    try {
      await resetPassword(values, i18n);
      // Once saved, only retry signing out if navigation cannot complete.
      setSuccess(true);
      await finishRecovery();
    } catch (cause) {
      let message = t`Something went wrong. Please try again.`;
      if (cause instanceof Error) {
        switch (cause.message) {
          case "Your reset session has expired. Request a new password reset link.":
            message = t`Your reset session has expired. Request a new password reset link.`;
            break;
          case "Complete two-factor authentication before resetting your password.":
            message = t`Complete two-factor authentication before resetting your password.`;
            break;
        }
        if ("code" in cause) {
          if (cause.code === "same_password")
            message = t`New password must be different from your current password.`;
          if (cause.code === "weak_password")
            message = t`Please choose a stronger password.`;
        }
      }
      setError(message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby={`${inputId}-title`}>
      <span className="eyebrow">
        <Trans>ACCOUNT RECOVERY</Trans>
      </span>
      <h1 id={`${inputId}-title`} className="auth-form-title mt-4">
        <Trans>Choose a new password</Trans>
      </h1>
      {success ? (
        <div className="mt-6 grid gap-5">
          <p role="status" className="text-sm text-text-primary">
            <Trans>Your password has been reset successfully.</Trans>
          </p>
          {signOutError && (
            <p role="alert" className="text-sm text-destructive">
              {signOutError}
            </p>
          )}
          <Button
            type="button"
            disabled={isSigningOut}
            onClick={finishRecovery}
            className="button-base button-primary h-12 cursor-pointer"
          >
            {isSigningOut
              ? t`Returning to sign in...`
              : t`Sign out and continue to sign in`}
          </Button>
        </div>
      ) : (
        <form
          noValidate
          action={resetPasswordHandler}
          onReset={(event) => event.preventDefault()}
          className="mt-6 grid gap-5"
          aria-busy={busy}
        >
          <fieldset disabled={busy} className="grid gap-5">
            <PasswordField
              id={`${inputId}-new`}
              label={t`New password`}
              error={errors.newPassword}
              name="newPassword"
              onChange={() =>
                setErrors((current) => ({ ...current, newPassword: undefined }))
              }
            />
            <PasswordField
              id={`${inputId}-confirm`}
              label={t`Confirm new password`}
              hint={null}
              error={errors.confirmPassword}
              name="confirmPassword"
              onChange={() =>
                setErrors((current) => ({
                  ...current,
                  confirmPassword: undefined,
                }))
              }
            />
          </fieldset>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button
            type="submit"
            disabled={busy}
            className="button-base button-primary h-12 cursor-pointer"
          >
            {busy ? t`Updating password...` : t`Reset password`}
          </Button>
          <Link
            href="/forgot-password"
            className="text-sm text-info underline underline-offset-4"
          >
            <Trans>Request a new reset link</Trans>
          </Link>
        </form>
      )}
    </section>
  );
}
