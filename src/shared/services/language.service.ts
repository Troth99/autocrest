"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import { languages, type LanguageCode } from "@/shared/lib/i18n/languages";

const languageCookie = "autocrest-language";
const languageSchema = z.enum(languages.map(({ code }) => code));

export async function getPreferredLanguage(): Promise<LanguageCode> {
  const cookieStore = await cookies();
  const result = languageSchema.safeParse(
    cookieStore.get(languageCookie)?.value,
  );
  return result.success ? result.data : "en";
}

export async function savePreferredLanguage(
  language: LanguageCode,
): Promise<void> {

  const selectedLanguage = languageSchema.parse(language);
  
  const cookieStore = await cookies();
  cookieStore.set(languageCookie, selectedLanguage, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
