import { defineConfig } from "@lingui/cli";
import { languages } from "./src/shared/lib/i18n/languages";

export default defineConfig({
  sourceLocale: "en",
  fallbackLocales: {
    default: "en",
  },
  locales: languages.map((lang) => lang.code),
  catalogs: [
    {
      path: "<rootDir>/src/locales/{locale}/navigation",
      include: [
        "<rootDir>/src/shared/components/Header",
        "<rootDir>/src/shared/components/LanguageSwitcher",
        "<rootDir>/src/features/garage/components/garrage-header/GarageHeaderTools.tsx",
      ],
    },
    {
      path: "<rootDir>/src/locales/{locale}/auth",
      include: ["<rootDir>/src/features/auth"],
    },
    {
      path: "<rootDir>/src/locales/{locale}/garage",
      include: ["<rootDir>/src/features/garage"],
      exclude: ["<rootDir>/src/features/garage/components/garrage-header/GarageHeaderTools.tsx"],
    },
    {
      path: "<rootDir>/src/locales/{locale}/profile",
      include: ["<rootDir>/src/features/profile"],
    },
  ],
});
