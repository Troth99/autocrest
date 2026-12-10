export const languages = [
  { code: "en", label: "English" },
  { code: "bg", label: "Български" },
  { code: "ro", label: "Română" },
  { code: "tr", label: "Türkçe" },
  { code: "de", label: "Deutsch" },
  { code: "it", label: "Italiano" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "sv", label: "Svenska" },
  { code: "nb", label: "Norsk bokmål" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];
