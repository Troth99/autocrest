"use client";

import { useMemo, type ReactNode } from "react";
import { setupI18n, type Messages } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import type { LanguageCode } from "@/shared/lib/i18n/languages";

type LinguiProviderProps = {
  children: ReactNode;
  locale: LanguageCode;
  messages: Messages;
};

export default function LinguiProvider({
  children,
  locale,
  messages,
}: LinguiProviderProps) {
  // Create a client-side instance using the catalog supplied by the server.
  // Recreate it when the switcher changes the language or catalog.
  const i18n = useMemo(
    () =>
      setupI18n({
        locale,
        messages: { [locale]: messages },
      }),
    [locale, messages],
  );

  // Make translations available to all Client Components inside this provider.
  return <I18nProvider i18n={i18n}>{children}</I18nProvider>;
}
