import type { AppUser } from "@/shared/types/currentUser";

export function getProfileDisplayDetails(user: AppUser, locale: string) {
  // Location shown in the personal information card.
  const countryName = user.countryCode
    ? (new Intl.DisplayNames([locale], { type: "region" }).of(
        user.countryCode,
      ) ?? user.countryCode)
    : null;

  const location =
    [user.city, user.region, countryName].filter(Boolean).join(", ") || null;

  // Account dates and sign-in details.
  const memberSince = new Intl.DateTimeFormat(
    locale === "en" ? "en-GB" : locale,
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  ).format(new Date(user.created_at));

  const lastSignIn = user.last_sign_in_at
    ? new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(user.last_sign_in_at))
    : null;

  return { location, memberSince, lastSignIn };
}
