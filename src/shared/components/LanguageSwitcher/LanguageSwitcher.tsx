"use client";

import { useState, useTransition } from "react";
import { Trans, useLingui } from "@lingui/react/macro";
import { Check, ChevronDown, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { languages, type LanguageCode } from "@/shared/lib/i18n/languages";
import { savePreferredLanguage } from "@/shared/services/language.service";

export default function LanguageSwitcher({ initialLanguage }: { initialLanguage: LanguageCode }) {
  const { t } = useLingui();

  const selectedLanguage = initialLanguage;

  const [isSaving, startTransition] = useTransition();
  const [hasError, setHasError] = useState(false);
  
  const currentLanguage = languages.find(({ code }) => code === selectedLanguage)!;
  const languageLabel = currentLanguage.label;

  function handleLanguageChange(language: LanguageCode) {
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
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        disabled={isSaving}
        aria-busy={isSaving}
        aria-label={t`Choose language. Selected: ${languageLabel}`}
        className="header-nav-link flex shrink-0 cursor-pointer items-center gap-2"
      >
        <Globe className="size-4" aria-hidden="true" />
        <span className="w-6 shrink-0 text-center uppercase">{selectedLanguage}</span>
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
    {hasError && <span role="alert" className="text-sm text-destructive"><Trans>Could not save your language. Please try again.</Trans></span>}
    </>
  );
}
