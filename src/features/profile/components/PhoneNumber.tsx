import { useLingui } from "@lingui/react/macro";

import { parsePhoneNumberFromString as parsePhoneNumber } from "libphonenumber-js";
import flags from "react-phone-number-input/flags";

export default function PhoneNumber({ value }: { value: string | null }) {
  const { t, i18n } = useLingui();
  const phoneNumber = value ? parsePhoneNumber(value, "BG") : undefined;
  const country = phoneNumber?.country;
  const Flag = country ? flags[country] : undefined;
  const countryName = country
    ? new Intl.DisplayNames([i18n.locale], { type: "region" }).of(country) ?? country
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
        {phoneNumber?.formatInternational() ?? (value || t`Not added`)}
      </span>
    </span>
  );
}
