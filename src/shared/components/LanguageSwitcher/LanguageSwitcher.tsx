"use client";

import { useState, useTransition } from "react";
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
  const selectedLanguage = initialLanguage;
  const [isSaving, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const currentLanguage = languages.find(({ code }) => code === selectedLanguage)!;

  function handleLanguageChange(language: LanguageCode) {
    setError(null);
    
    startTransition(async () => {
      try {
        await savePreferredLanguage(language);
      } catch {
        setError("Could not save your language. Please try again.");
      }
    });
  }

  return (
    <>
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        disabled={isSaving}
        aria-busy={isSaving}
        aria-label={`Choose language. Selected: ${currentLanguage.label}`}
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
    {error && <span role="alert" className="text-sm text-destructive">{error}</span>}
    </>
  );
}
