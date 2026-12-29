"use client";

import { useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { Trans, useLingui } from "@lingui/react/macro";
import { Check, ChevronDown, Globe, LoaderCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { languages, type LanguageCode } from "@/shared/lib/i18n/languages";
import { savePreferredLanguage } from "@/shared/actions/language.actions";

export default function LanguageSwitcher({
  initialLanguage,
}: {
  initialLanguage: LanguageCode;
}) {
  const { t } = useLingui();

  const selectedLanguage = initialLanguage;

  const [isSaving, startTransition] = useTransition();
  const [hasError, setHasError] = useState(false);

  const currentLanguage = languages.find(
    ({ code }) => code === selectedLanguage,
  )!;
  const languageLabel = currentLanguage.label;

  function handleLanguageChange(language: LanguageCode) {
    if (language === selectedLanguage || isSaving) return;
    setHasError(false);

    startTransition(async () => {
      try {
        await savePreferredLanguage(language);
      } catch {
        setHasError(true);
      }
    });
  }

  return (
    <>
      {isSaving &&
        createPortal(
          <div
            role="status"
            aria-busy="true"
            className="fixed inset-0 z-[100] flex cursor-wait items-center justify-center bg-black/40"
          >
            <LoaderCircle
              className="size-10 text-white motion-safe:animate-spin"
              aria-hidden="true"
            />
            <span className="sr-only">
              <Trans>Loading page...</Trans>
            </span>
          </div>,
          document.body,
        )}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          disabled={isSaving}
          aria-busy={isSaving}
          aria-label={`${selectedLanguage.toUpperCase()}: ${t`Choose language. Selected: ${languageLabel}`}`}
          className="header-nav-link flex shrink-0 cursor-pointer items-center gap-2"
        >
          <Globe className="size-4" aria-hidden="true" />
          <span className="w-6 shrink-0 text-center uppercase">
            {selectedLanguage}
          </span>
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-48">
          {languages.map(({ code, label }, index) => (
            <DropdownMenuGroup key={code}>
              {index > 0 && <DropdownMenuSeparator />}

              <DropdownMenuItem
                className="cursor-pointer"
                disabled={isSaving}
                onClick={() => handleLanguageChange(code)}
              >
                <span lang={code}>{label}</span>
                {selectedLanguage === code && (
                  <Check className="ml-auto size-4" aria-hidden="true" />
                )}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      {hasError && (
        <span role="alert" className="text-sm text-destructive">
          <Trans>Could not save your language. Please try again.</Trans>
        </span>
      )}
    </>
  );
}
