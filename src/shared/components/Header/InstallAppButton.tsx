"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Trans, useLingui } from "@lingui/react/macro";
import { ArrowDownToLine } from "lucide-react";
import Image from "next/image";

// The browser's install event includes a method for opening its native prompt.
type InstallPromptEvent = Event & {
  prompt: () => Promise<{ outcome: "accepted" | "dismissed" }>;
};

function subscribeToDisplayMode(onChange: () => void) {
  // Notify React when the app switches into or out of standalone mode.
  const displayMode = globalThis.matchMedia("(display-mode: standalone)");
  displayMode.addEventListener("change", onChange);
  return () => displayMode.removeEventListener("change", onChange);
}

function isStandalone() {
  // Safari on iOS uses navigator.standalone instead of the display-mode query.
  return (
    globalThis.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export default function InstallAppButton() {
  const { t } = useLingui();
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(
    null,
  );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  // Store the instruction type so visible instructions follow language changes.
  const [instructionType, setInstructionType] = useState<
    "apple" | "browser" | "error" | null
  >(null);
  const instructions =
    instructionType === "apple"
      ? t`Open this site in Safari, tap Share, then Add to Home Screen.`
      : instructionType === "browser"
        ? t`Open your browser menu and choose Install app or Add to Home screen. If AutoCrest is already installed, open it from its icon.`
        : instructionType === "error"
          ? t`Could not start installation. Use your browser menu to install AutoCrest.`
          : "";
  // Hide the button during server rendering; check the real mode in the browser.
  const standalone = useSyncExternalStore(
    subscribeToDisplayMode,
    isStandalone,
    () => true,
  );

  useEffect(() => {
    function handleInstallPrompt(event: Event) {
      // Save the prompt so it can be opened by our button instead of automatically.
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
      setInstructionType(null);
    }

    function handleInstalled() {
      setIsInstalled(true);
      setInstallPrompt(null);
    }

    globalThis.addEventListener("beforeinstallprompt", handleInstallPrompt);
    globalThis.addEventListener("appinstalled", handleInstalled);
    return () => {
      // Remove listeners when the component unmounts.
      globalThis.removeEventListener(
        "beforeinstallprompt",
        handleInstallPrompt,
      );
      globalThis.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  async function handleInstall() {
    if (!installPrompt) {
      // Browsers without an available native prompt need manual instructions.
      const isAppleDevice =
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      setInstructionType(isAppleDevice ? "apple" : "browser");
      return;
    }

    setIsInstalling(true);
    setInstructionType(null);
    try {
      // Open the native prompt from the user's click and wait for their choice.
      const { outcome } = await installPrompt.prompt();
      if (outcome === "accepted") setIsInstalled(true);
    } catch {
      setInstructionType("error");
    } finally {
      // Each saved install event can only be used once.
      setInstallPrompt(null);
      setIsInstalling(false);
    }
  }

  // Hide in the installed app or after installation is accepted in this page.
  // This does not detect every existing installation from a regular browser tab.
  if (standalone || isInstalled) return null;

  return (
    <div className="mt-4 md:hidden">
      <button
        type="button"
        className="group flex w-full items-center gap-3 rounded-2xl border border-blue-400/30 bg-linear-to-br from-blue-600 to-indigo-700 p-3 text-left text-white shadow-lg shadow-blue-950/20 outline-offset-4 transition-colors hover:border-blue-300/70 focus-visible:outline-2 focus-visible:outline-focus disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none"
        onClick={handleInstall}
        disabled={isInstalling}
        aria-describedby={instructions ? "install-app-instructions" : undefined}
      >
        <Image
          src="/icon-192.png"
          alt=""
          width={44}
          height={44}
          className="shrink-0 rounded-xl ring-1 ring-white/15"
        />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">
            {isInstalling ? (
              <Trans>Installing…</Trans>
            ) : (
              <Trans>Install AutoCrest</Trans>
            )}
          </span>
          <span className="mt-0.5 block text-xs text-blue-100">
            <Trans>Your garage, one tap away</Trans>
          </span>
        </span>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15 group-hover:bg-white/25">
          <ArrowDownToLine aria-hidden="true" className="size-4" />
        </span>
      </button>
      {instructions && (
        <p
          id="install-app-instructions"
          role="status"
          className="mt-2 text-sm text-muted"
        >
          {instructions}
        </p>
      )}
    </div>
  );
}
