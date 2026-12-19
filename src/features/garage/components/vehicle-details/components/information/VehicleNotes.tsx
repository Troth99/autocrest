import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
type Props = {
  description: string | null;
};

export default async function VehicleNotes({ description }: Props) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <section className="section-card">
      <h2 className="text-lg font-semibold">
        <Trans>Notes</Trans>
      </h2>
      <p className="mt-3 whitespace-pre-wrap section-description">
        {description?.trim() || t(msg`No notes added yet.`)}
      </p>
    </section>
  );
}
