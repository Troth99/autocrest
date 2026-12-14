import { Trans, useLingui } from "@lingui/react/macro";

import ProfileNameFields from "@/features/profile/edit-profile/components/ProfileNameFields";
import { useState } from "react";
import PhoneEditSelector from "@/features/profile/edit-profile/components/PhoneEditSelector";
import type { AppUser } from "@/shared/types/currentUser";

export type ProfileDetailsFieldsProps = {
  user: AppUser;
  phone: string;
  errors: Partial<Record<"firstName" | "lastName", string>>;
  isSaving: boolean;
  phoneError: string | null;
  onPhoneChange: (value: string) => void;
};
export default function ProfileDetailsFields({
  user,
  phone,
  errors,
  isSaving,
  phoneError,
  onPhoneChange,
}: ProfileDetailsFieldsProps) {
  const { t } = useLingui();
  const [bio, setBio] = useState(user.bio ?? "");
  return (
    <section className="grid items-start gap-5 sm:grid-cols-2">
      <ProfileNameFields
        fullName={user.fullName ?? ""}
        errors={errors}
        isSaving={isSaving}
      />{" "}
      <label className="form-field" htmlFor="username">
        <Trans>Username</Trans>
        <input
          data-slot="input"
          className="native-input"
          id="username"
          placeholder={t`username`}
          name="username"
          defaultValue={user.username ?? ""}
          disabled={isSaving}
        />
      </label>
      <PhoneEditSelector
        value={phone}
        error={phoneError}
        onChange={onPhoneChange}
        disabled={isSaving}
      />
      <label className="form-field" htmlFor="location">
        <Trans>Location</Trans>
        <input
          data-slot="input"
          className="native-input"
          id="location"
          placeholder={t`City`}
          name="city"
          defaultValue={user.city ?? ""}
          disabled={isSaving}
        />
      </label>
      <label className="form-field sm:col-span-2">
        <Trans>About</Trans>
        <textarea
          id="bio"
          rows={4}
          maxLength={255}
          aria-describedby="bio-character-count"
          placeholder={t`Tell people a little about yourself.`}
          className="profile-description-input"
          name="bio"
          value={bio}
          onChange={(event) => setBio(event.target.value)}
          disabled={isSaving}
        />
        <span
          id="bio-character-count"
          className="text-right text-xs font-normal text-muted"
        >
          <Trans>{bio.length} / 255 characters</Trans>
        </span>
      </label>
    </section>
  );
}
