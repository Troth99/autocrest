export function formatVehicleValue(
  value: string | number | null | undefined,
  fallback = "Not provided",
): string {
  if (value == null || (typeof value === "string" && value.trim() === "")) {
    return fallback;
  }

  return String(value);
}
