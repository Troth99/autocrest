// Formats a date-only value (YYYY-MM-DD) in local time.


export function formatDate(date: string, locale = "en-GB"): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
