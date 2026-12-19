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
      path: "<rootDir>/src/locales/{locale}/home",
      include: [
        "<rootDir>/src/features/marketing/components/*Section.tsx",
        "<rootDir>/src/features/marketing/components/WhyAutoCrestPage.tsx",
        "<rootDir>/src/features/marketing/components/HowItWorksPage.tsx",
        "<rootDir>/src/shared/components/VehicleTypes",
        "<rootDir>/src/shared/components/Footer",
      ],
    },
    {
      path: "<rootDir>/src/locales/{locale}/navigation",
      include: [
        "<rootDir>/src/shared/components/Header",
        "<rootDir>/src/shared/components/LanguageSwitcher",
        "<rootDir>/src/shared/components/AccountNavigation",
        "<rootDir>/src/shared/components/Loader",
        "<rootDir>/src/shared/components/NavigationProgress",
        "<rootDir>/src/shared/components/Modal",
        "<rootDir>/src/shared/components/comingSoon",
        "<rootDir>/src/app/**/loading.tsx",
        "<rootDir>/src/app/not-found.tsx",
        "<rootDir>/src/app/**/error.tsx",
        "<rootDir>/src/app/layout.tsx",
        "<rootDir>/src/app/manifest.ts",
        "<rootDir>/src/features/garage/components/garrage-header/GarageHeaderTools.tsx",
        "<rootDir>/src/features/garage/components/garrage-header/GarageSearch.tsx",
      ],
    },
    {
      path: "<rootDir>/src/locales/{locale}/auth",
      include: ["<rootDir>/src/features/auth"],
    },
    {
      path: "<rootDir>/src/locales/{locale}/garage",
      include: [
        "<rootDir>/src/features/garage",
        "<rootDir>/src/shared/utils/getSharedFormMessage.ts",
        "<rootDir>/src/app/**/vehicles/**/page.tsx",
        "<rootDir>/src/app/**/vehicles/**/not-found.tsx",
        "<rootDir>/src/app/**/@modal/**/add-record/page.tsx",
        "<rootDir>/src/app/**/expenses/add/page.tsx",
        "<rootDir>/src/app/**/@modal/**/expenses/add/page.tsx",
        "<rootDir>/src/app/**/expenses/(overview)/layout.tsx",
      ],
      exclude: [
        "<rootDir>/src/features/garage/components/garrage-header/GarageHeaderTools.tsx",
        "<rootDir>/src/features/garage/components/garrage-header/GarageSearch.tsx",
      ],
    },
    {
      path: "<rootDir>/src/locales/{locale}/profile",
      include: [
        "<rootDir>/src/features/profile",
        "<rootDir>/src/shared/utils/getSharedFormMessage.ts",
      ],
    },
  ],
});
