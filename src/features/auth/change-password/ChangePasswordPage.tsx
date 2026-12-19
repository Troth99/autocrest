import ChangePasswordForm from "@/features/auth/change-password/components/ChangePasswordForm";
import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";

export default async function ChangePasswordPage() {
  await initLingui();
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-10 sm:py-14">
      <span className="eyebrow">
        <Trans>ACCOUNT SECURITY</Trans>
      </span>
      <h1 className="page-title mt-4">
        <Trans>Change password</Trans>
      </h1>
      <p className="mt-2 section-description sm:text-base">
        <Trans>
          Update your password to keep your AutoCrest account secure.
        </Trans>
      </p>
      <section className="card-base mt-8">
        <ChangePasswordForm />
      </section>
    </main>
  );
}
