import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";

import { Button } from "@/shared/components/ui/button";
import { CircleAlert, Trash2 } from "lucide-react";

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
                Account deletion will be available here in a future update.
              </Trans>
            </p>
          </div>
        </div>
        <Button
          variant="destructive"
          size="lg"
          disabled
          className="rounded-full px-4"
        >
          <Trash2 />
          <Trans>Delete account</Trans>
        </Button>
      </div>
    </section>
  );
}
