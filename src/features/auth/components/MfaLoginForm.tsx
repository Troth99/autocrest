"use client";

import { useId, useRef, useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { logoutUser } from "@/features/auth/actions/auth.actions";
import { verifyMfaCode } from "@/features/auth/services/mfa.service";
import { Trans, useLingui } from "@lingui/react/macro";
import { getMfaErrorMessage } from "@/features/profile/utils/getMfaErrorMessage";

export default function MfaLoginForm({
  factors,
  nextPath = "/",
}: {
  factors: { id: string; name: string }[];
  nextPath?: "/" | "/reset-password";
}) {
  const { t, i18n } = useLingui();
  const router = useRouter();
  const inputId = useId();
  const isSubmittingRef = useRef(false);
  const [factorId, setFactorId] = useState(factors[0]?.id ?? "");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function executeAuthAction(action: () => Promise<void>) {
    if (isSubmittingRef.current) return;
    

    isSubmittingRef.current = true;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (cause) {
      const message = getMfaErrorMessage(cause, i18n);
      setError(
        message &&
          (i18n.locale === "en" ||
            !(cause instanceof Error) ||
            message !== cause.message)
          ? message
          : t`Could not complete verification. Please try again.`,
      );
    } finally {
      isSubmittingRef.current = false;
      setBusy(false);
    }
  }

  async function handleVerify(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    await executeAuthAction(async () => {
      if (!factors.some((factor) => factor.id === factorId)) {
        setError(t`Select an authenticator to continue.`);
        return;
      }
      await verifyMfaCode(factorId, code);
      setCode("");
      router.replace(nextPath);
      router.refresh();
    });
  }

  async function handleSignOut() {
    await executeAuthAction(async () => {
      await logoutUser();
      router.replace("/login");
      router.refresh();
    });
  }

  return (
    <section
      className="card-base w-full"
      aria-labelledby={`${inputId}-title`}
      aria-busy={busy}
    >
      <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-accent-text">
        <ShieldCheck className="size-6" />
      </span>
      <span className="eyebrow">
        <Trans>AUTOCREST ACCOUNT</Trans>
      </span>
      <h1
        id={`${inputId}-title`}
        className="mt-4 text-3xl font-semibold tracking-tight text-text-primary"
      >
        <Trans>Verify your sign-in</Trans>
      </h1>
      <p className="mt-3 section-description">
        <Trans>
          Enter the six-digit code from your authenticator app to continue.
        </Trans>
      </p>
      {factors.length === 0 && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          <Trans>
            No supported authenticator was found. Sign out and contact support
            if this continues.
          </Trans>
        </p>
      )}
      <form className="mt-6 grid gap-4" onSubmit={handleVerify}>
        {factors.length > 1 && (
          <div className="grid gap-2">
            <label className="field-label" htmlFor={`${inputId}-factor`}>
              <Trans>Authenticator</Trans>
            </label>
            <select
              id={`${inputId}-factor`}
              value={factorId}
              disabled={busy}
              className="form-input"
              onChange={(event) => {
                setFactorId(event.target.value);
                setCode("");
                setError("");
              }}
            >
              {factors.map((factor) => (
                <option key={factor.id} value={factor.id}>
                  {factor.name}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="grid gap-2">
          <label className="field-label" htmlFor={inputId}>
            <Trans>Authenticator code</Trans>
          </label>
          <input
            autoFocus
            data-slot="input"
            id={inputId}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="000000"
            disabled={busy || !factorId}
            className="native-input h-12 text-center font-mono text-xl tracking-[0.35em] md:text-xl"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
          />
        </div>
        {error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          disabled={busy || !factorId}
          className="button-primary button-base h-12 w-full cursor-pointer text-sm font-semibold md:text-base"
        >
          {busy ? t`Please wait...` : t`Verify and continue`}
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={busy}
          className="h-11 w-full cursor-pointer text-sm font-semibold md:text-base"
          onClick={handleSignOut}
        >
          <Trans>Sign out and use another account</Trans>
        </Button>
      </form>
    </section>
  );
}
