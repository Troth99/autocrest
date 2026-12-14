import { Trans, useLingui } from "@lingui/react/macro";

import { AtSign, Mail, MapPin, Phone, UserRound } from "lucide-react";
import DetailRow from "./DetailRow";
import SectionHeading from "./SectionHeading";
import PhoneNumber from "./PhoneNumber";

export default function PersonalInformationCard({
  fullName,
  username,
  email,
  phone,
  location,
  bio,
}: {
  fullName: string | null;
  username: string;
  email: string;
  phone: string | null;
  location: string | null;
  bio: string | null;
}) {
  const { t } = useLingui();
  return (
    <section id="personal-information" className="panel-card p-6 sm:p-7">
      <SectionHeading
        icon={<UserRound />}
        title={t`Profile details`}
      />
      <dl className="mt-6 divide-y divide-line border-y border-line">
        <DetailRow
          icon={<UserRound />}
          label={t`Full name`}
          value={fullName?.trim() || t`Not added`}
        />
        <DetailRow icon={<AtSign />} label={t`Username`} value={`@${username}`} />
        <DetailRow icon={<Mail />} label={t`Email`} value={email} />
        <DetailRow
          icon={<Phone />}
          label={t`Phone number`}
          value={<PhoneNumber value={phone} />}
        />
        <DetailRow
          icon={<MapPin />}
          label={t`Location`}
          value={location ?? t`Not added`}
        />
      </dl>
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">
          <Trans>About</Trans>
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
          {bio ?? t`No bio added yet.`}
        </p>
      </div>
    </section>
  );
}
