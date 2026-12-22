import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";

import { CircleAlert } from "lucide-react";
import DeleteAccountDialog from "@/features/profile/components/DeleteAccountDialog";

export default async function DangerZone() {
  await initLingui();
  return (
    <section className="mt-5 rounded-3xl border border-destructive/25 bg-destructive/5 p-6 sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-5">
          <span className="profile-danger-icon">
            <CircleAlert />
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking text-text-primary">
              <Trans>Danger zone</Trans>
            </h2>
            <p className="mt-1 section-description">
              <Trans>
                Permanently delete your account and its associated data.
              </Trans>
            </p>
          </div>
        </div>
        <DeleteAccountDialog />
      </div>
    </section>
  );
}
