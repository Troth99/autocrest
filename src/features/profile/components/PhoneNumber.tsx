import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";

import { parsePhoneNumberFromString as parsePhoneNumber } from "libphonenumber-js";
import flags from "react-phone-number-input/flags";

export default async function PhoneNumber({ value }: { value: string | null }) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const phoneNumber = value ? parsePhoneNumber(value, "BG") : undefined;
  const country = phoneNumber?.country;
  const Flag = country ? flags[country] : undefined;
  const countryName = country
    ? (new Intl.DisplayNames([i18n.locale], { type: "region" }).of(country) ??
      country)
    : "";

  return (
    <span className="inline-flex items-center gap-2">
      {Flag ? (
        <span
          title={countryName}
          className="inline-flex h-3.5 w-5 shrink-0 overflow-hidden rounded-xs [&>svg]:size-full"
        >
          <Flag title={countryName} />
        </span>
      ) : null}
      <span>
        {phoneNumber?.formatInternational() ?? (value || t(msg`Not added`))}
      </span>
    </span>
  );
}
