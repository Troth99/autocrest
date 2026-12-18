import { Trans, useLingui } from "@lingui/react/macro";

import type { ProfileDetailsFieldsProps } from "@/features/profile/edit-profile/components/ProfileDetailsFields";
import { getEditProfileMessage } from "@/features/profile/utils/getEditProfileMessage";

type Props = Pick<ProfileDetailsFieldsProps, "errors" | "isSaving"> & { fullName: string };
export default function ProfileNameFields({ fullName, errors, isSaving }: Props) {
  const { t, i18n } = useLingui();
  const [firstName = "", ...remainingNames] = fullName.split(/\s+/);
  return (<>
            <label
              className="form-field"
              htmlFor="first-name"
            >
              <Trans>First name</Trans>
              <input data-slot="input" className="native-input"
                id="first-name"
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={
                  errors.firstName ? "first-name-error" : undefined
                }
                autoComplete="given-name"
                placeholder={t`Your first name`}
                disabled={isSaving}
                name="firstName"
                defaultValue={firstName}
              />
              {errors.firstName && (
                <span
                  id="first-name-error"
                  className="text-xs text-destructive"
                  role="alert"
                >
                  {getEditProfileMessage(errors.firstName, i18n)}
                </span>
              )}
            </label>
            <label
              className="form-field"
              htmlFor="last-name"
            >
              <Trans>Last name</Trans>
              <input data-slot="input" className="native-input"
                id="last-name"
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={
                  errors.lastName ? "last-name-error" : undefined
                }
                autoComplete="family-name"
                placeholder={t`Your last name`}
                disabled={isSaving}
                name="lastName"
                defaultValue={remainingNames.join(" ")}
              />
              {errors.lastName && (
                <span
                  id="last-name-error"
                  className="text-xs text-destructive"
                  role="alert"
                >
                  {getEditProfileMessage(errors.lastName, i18n)}
                </span>
              )}
            </label>

</>);
}

