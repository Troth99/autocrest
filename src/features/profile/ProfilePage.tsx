import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";

import AccountSecurityCard from "./components/AccountSecurityCard";
import DangerZone from "./components/DangerZone";
import PersonalInformationCard from "./components/PersonalInformationCard";
import CompleteYourSetup from "./components/ProfileCompletion";
import ProfileHero from "./components/ProfileHero";
import { getProfileDisplayDetails } from "@/features/profile/utils/getProfileDisplayDetails";
import getCurrentUser from "@/shared/services/current-user.service";

export default async function ProfilePage() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const { user, profileError } = await getCurrentUser();

  if (profileError) {
    throw new Error(profileError);
  }
  if (!user) return null;

  const { location, memberSince, lastSignIn } = getProfileDisplayDetails(
    user,
    i18n.locale,
  );
  const provider = user.signInProvider;
  const providerName = provider
    ? `${provider.charAt(0).toUpperCase()}${provider.slice(1)}`
    : "";
  const signInMethod =
    provider === "email"
      ? t(msg`Email and password`)
      : provider
        ? t(msg`${providerName} account`)
        : t(msg`Not available`);

  return (
    <main className="mx-auto w-full max-w-310 flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <div>
          <span className="eyebrow">
            <Trans>ACCOUNT</Trans>
          </span>
          <h1 className="page-title mt-4">
            <Trans>Profile</Trans>
          </h1>
          <p className="mt-2 max-w-xl section-description sm:text-base">
            <Trans>Your identity and account security in one place.</Trans>
          </p>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-stretch">
        <aside className="min-w-0 lg:col-start-1 lg:row-start-1">
          <ProfileHero
            name={user.fullName || user.username || "user"}
            email={user.email ?? t(msg`No email available`)}
            memberSince={memberSince}
            avatarUrl={user.avatarUrl ?? null}
          />
        </aside>
        <div className="min-w-0 lg:col-start-2 lg:row-start-1">
          <PersonalInformationCard
            fullName={user.fullName ?? null}
            username={user.username || "user"}
            email={user.email ?? t(msg`No email available`)}
            phone={user.phone ?? null}
            location={location}
            bio={user.bio ?? null}
          />
        </div>
        <aside className="min-w-0 lg:col-start-1 lg:row-start-2 [&>section]:h-full">
          <CompleteYourSetup user={user} />
        </aside>
        <div className="profile-details-layout">
          <AccountSecurityCard
            signInMethod={signInMethod}
            lastSignIn={lastSignIn ?? t(msg`Not available`)}
          />
          <DangerZone />
        </div>
      </div>
    </main>
  );
}
