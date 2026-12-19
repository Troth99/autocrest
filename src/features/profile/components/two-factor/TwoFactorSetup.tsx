"use client";

import { useLingui } from "@lingui/react/macro";
import { getMfaErrorMessage } from "@/features/profile/utils/getMfaErrorMessage";

import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import TwoFactorStatusCard, {
  type TwoFactorStatus,
} from "@/features/profile/components/two-factor/TwoFactorStatusCard";
import TwoFactorSetupDialog, {
  type TwoFactorSetupData,
} from "@/features/profile/components/two-factor/TwoFactorSetupUI";
import {
  cancelMfaSetup,
  listMfaFactors,
  startMfaSetup,
  verifyMfaCode,
} from "@/features/auth/services/mfa.service";

export default function TwoFactorSetup() {
  const { t, i18n } = useLingui();
  const inputId = useId();
  const busyRef = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [complete, setComplete] = useState(false);
  const [status, setStatus] = useState<TwoFactorStatus>("loading");
  const [setup, setSetup] = useState<TwoFactorSetupData | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  //check if two-factor is enabled on mount and update status accordingly. If an error occurs, set the status to "error" and display the error message.
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const factors = await listMfaFactors();
        if (active)
          setStatus(
            factors.totp.some((factor) => factor.status === "verified")
              ? "enabled"
              : "disabled",
          );
      } catch (cause) {
        if (active) {
          setStatus("error");
          setError(
            getMfaErrorMessage(cause, i18n) ??
              t`Could not load two-factor authentication. Refresh to retry.`,
          );
        }
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [t, i18n]);

  //Shared function to run an async action while managing busy state and error handling.
  async function run(action: () => Promise<void>) {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (cause) {
      setError(
        getMfaErrorMessage(cause, i18n) ??
          t`Something went wrong. Please try again.`,
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  //Function to verify the two-factor authentication code entered by the user. If verification is successful, update the status to "enabled" and reset the setup state.
  async function verify(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!setup) return;
    await run(async () => {
      await verifyMfaCode(setup.factorId, code);
      setStatus("enabled");
      setSetup(null);
      setCode("");
      setComplete(true);
    });
  }

  //Function to close the two-factor setup dialog. If a setup is in progress, cancel it and reset the state.
  async function closeSetup() {
    if (busyRef.current) return;
    await run(async () => {
      if (setup) await cancelMfaSetup(setup.factorId);
      setOpen(false);
      setSetup(null);
      setCode("");
    });
  }

  //Function to prepare the two-factor setup by starting the MFA setup process and updating the setup state.
  async function prepareSetup() {
    await run(async () => {
      setSetup(await startMfaSetup());
    });
  }

  async function openSetup() {
    setComplete(false);
    setOpen(true);
    await prepareSetup();
  }

  return (
    <TwoFactorStatusCard
      status={status}
      busy={busy}
      error={open ? "" : error}
      inputId={inputId}
      triggerRef={triggerRef}
      onEnable={openSetup}
      onRemoved={(stillEnabled) =>
        setStatus(stillEnabled ? "enabled" : "disabled")
      }
    >
      <TwoFactorSetupDialog
        open={open}
        complete={complete}
        busy={busy}
        setup={setup}
        code={code}
        error={error}
        inputId={inputId}
        triggerRef={triggerRef}
        onClose={closeSetup}
        onVerify={verify}
        onCodeChange={setCode}
        onRetry={prepareSetup}
      />
    </TwoFactorStatusCard>
  );
}
