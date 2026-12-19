import type { I18n, MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { getVehicleFormMessage } from "./getVehicleFormMessage";

const messages: Record<string, MessageDescriptor> = {
  "Scheduled maintenance": msg`Scheduled maintenance`,
  Repair: msg`Repair`,
  Diagnostics: msg`Diagnostics`,
  "Manufacturer recall": msg`Manufacturer recall`,
  "Engine oil": msg`Engine oil`,
  "Transmission oil": msg`Transmission oil`,
  "Gear / differential oil": msg`Gear / differential oil`,
  "Power steering fluid": msg`Power steering fluid`,
  "Brake fluid": msg`Brake fluid`,
  Coolant: msg`Coolant`,
  "Completed — no further work needed": msg`Completed — no further work needed`,
  "Partially resolved": msg`Partially resolved`,
  "Follow-up visit needed": msg`Follow-up visit needed`,
  petrol: msg`Petrol`,
  diesel: msg`Diesel`,
  electric: msg`Electric`,
  hybrid: msg`Hybrid`,
  plug_in_hybrid: msg`Plug-in hybrid`,
  lpg: msg`LPG`,
  cng: msg`CNG`,
  other: msg`Other`,
  manual: msg`Manual`,
  automatic: msg`Automatic`,
  semi_automatic: msg`Semi-automatic`,
  personal: msg`Personal`,
  business: msg`Business`,
  mixed: msg`Mixed`,
  "Oil & filters": msg`Oil & filters`,
  Brakes: msg`Brakes`,
  "Tires & wheels": msg`Tyres & wheels`,
  Battery: msg`Battery`,
  "Engine timing belt / chain": msg`Timing belt / chain`,
  "Transmission & clutch": msg`Transmission & clutch`,
  "Drivetrain & differential": msg`Drivetrain & differential`,
  "Suspension & steering": msg`Suspension & steering`,
  "Air conditioning": msg`Air conditioning`,
  "Cooling system": msg`Cooling system`,
  "Electrical system": msg`Electrical system`,
  "Engine repair": msg`Engine repair`,
  "Exhaust system": msg`Exhaust system`,
  "Bodywork & accessories": msg`Bodywork & accessories`,
  "Other service": msg`Other service`,
  Fuel: msg`Fuel`,
  Charging: msg`Charging`,
  Insurance: msg`Insurance`,
  "Tax & registration": msg`Tax & registration`,
  "Parking & tolls": msg`Parking & tolls`,
  Cleaning: msg`Cleaning`,
  Accessories: msg`Accessories`,
  Other: msg`Other`,
  "Not provided": msg`Not provided`,
  "Recorded date cannot be in the future.": msg`Recorded date cannot be in the future.`,
  "Recorded date cannot be earlier than the last mileage update.": msg`Recorded date cannot be earlier than the last mileage update.`,
  "Enter the new mileage.": msg`Enter the new mileage.`,
  "Choose a valid recorded date.": msg`Choose a valid recorded date.`,
  "Keep the reason under 500 characters.": msg`Keep the reason under 500 characters.`,
  "Enter a reason for this adjustment.": msg`Enter a reason for this adjustment.`,
  "Confirm this mileage adjustment before saving.": msg`Confirm this mileage adjustment before saving.`,
  euro_1: msg`Euro 1`,
  euro_2: msg`Euro 2`,
  euro_3: msg`Euro 3`,
  euro_4: msg`Euro 4`,
  euro_5: msg`Euro 5`,
  euro_6: msg`Euro 6`,
};

// Only translate application labels; names, notes and custom service titles stay as entered.
export function getVehicleDetailsMessage(value: string, i18n: I18n): string {
  const t = i18n._.bind(i18n);
  const descriptor = messages[value];
  if (descriptor) return t(descriptor);
  const lowerMileage = value.match(/^Mileage cannot be lower than (.+) km\.$/);
  if (lowerMileage) {
    const mileage = Number(lowerMileage[1].replace(/\D/g, "")).toLocaleString(
      i18n.locale,
    );
    return t(msg`Mileage cannot be lower than ${mileage} km.`);
  }
  return getVehicleFormMessage(value, i18n);
}

export function getVehicleDetailsError(
  value: string,
  i18n: I18n,
  fallback: string,
): string {
  if (!value) return fallback;
  const translated = getVehicleDetailsMessage(value, i18n);
  // Unknown provider errors may be untranslated technical text; show the operation's message.
  return i18n.locale !== "en" && translated === value && !messages[value]
    ? fallback
    : translated;
}
