import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";

import { Clock3, KeyRound, ShieldCheck } from "lucide-react";
import TwoFactorSetup from "@/features/profile/components/two-factor/TwoFactorSetup";
import SectionHeading from "./SectionHeading";
import StatusRow from "./StatusRow";

export default async function AccountSecurityCard({
  signInMethod,
  lastSignIn,
}: {
  signInMethod: string;
  lastSignIn: string;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <section id="account-security" className="panel-card p-6 sm:p-7">
      <SectionHeading
        icon={<ShieldCheck />}
        title={t(msg`Account security`)}
      />
      <div className="mt-6 grid gap-4 md:grid-cols-3 [&>div]:min-h-48 [&>div]:p-5">
        <StatusRow
          icon={<KeyRound />}
          title={t(msg`Sign-in method`)}
          description={signInMethod}
          tone="good"
        />
        <StatusRow
          icon={<Clock3 />}
          title={t(msg`Last sign-in`)}
          description={lastSignIn}
          tone="neutral"
        />
        <TwoFactorSetup />
      </div>
    </section>
  );
}
