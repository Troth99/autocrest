import { Trans, useLingui } from "@lingui/react/macro";

import PhoneInput, { getCountries } from "react-phone-number-input";
import phoneLabels from "react-phone-number-input/locale/en.json";
import "react-phone-number-input/style.css";
import PhoneCountrySelect from "./PhoneCountrySelect";
import { getEditProfileMessage } from "@/features/profile/utils/getEditProfileMessage";

type Props = {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
  error: string | null;
};

export default function PhoneEditSelector({
  value,
  onChange,
  error,
  disabled,
}: Props) {
  const { t, i18n } = useLingui();
  const countryNames = new Intl.DisplayNames([i18n.locale], { type: "region" });
  const labels = {
    ...phoneLabels,
    ...Object.fromEntries(
      getCountries().map((country) => [
        country,
        countryNames.of(country) ?? country,
      ]),
    ),
    country: t`Phone country`,
    phone: t`Phone number`,
    ZZ: t`International`,
  };
  return (
    <div className="form-field">
      <label htmlFor="phone">
        <Trans>Phone number</Trans>
      </label>

      <PhoneInput
        labels={labels}
        id="phone"
        disabled={disabled}
        name="phone"
        defaultCountry="BG"
        international
        countryCallingCodeEditable={false}
        countrySelectComponent={PhoneCountrySelect}
        className="flex min-w-0 items-center gap-2 [&_.PhoneInputInput]:min-w-0"
        value={value || undefined}
        onChange={(nextValue) => onChange(nextValue ?? "")}

        inputComponent="input"
        placeholder={t`Phone number`}
      />
      <div role="alert" className="min-h-5 text-sm text-destructive">
        {error ? getEditProfileMessage(error, i18n) : null}
      </div>
    </div>
  );
}
