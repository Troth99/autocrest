import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";

import { AtSign, Mail, MapPin, Phone, UserRound } from "lucide-react";
import DetailRow from "./DetailRow";
import SectionHeading from "./SectionHeading";
import PhoneNumber from "./PhoneNumber";

export default async function PersonalInformationCard({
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
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <section id="personal-information" className="panel-card p-6 sm:p-7">
      <SectionHeading icon={<UserRound />} title={t(msg`Profile details`)} />
      <dl className="mt-6 divide-y divide-line border-y border-line">
        <DetailRow
          icon={<UserRound />}
          label={t(msg`Full name`)}
          value={fullName?.trim() || t(msg`Not added`)}
        />
        <DetailRow
          icon={<AtSign />}
          label={t(msg`Username`)}
          value={`@${username}`}
        />
        <DetailRow icon={<Mail />} label={t(msg`Email`)} value={email} />
        <DetailRow
          icon={<Phone />}
          label={t(msg`Phone number`)}
          value={<PhoneNumber value={phone} />}
        />
        <DetailRow
          icon={<MapPin />}
          label={t(msg`Location`)}
          value={location ?? t(msg`Not added`)}
        />
      </dl>
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">
          <Trans>About</Trans>
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
          {bio ?? t(msg`No bio added yet.`)}
        </p>
      </div>
    </section>
  );
}
