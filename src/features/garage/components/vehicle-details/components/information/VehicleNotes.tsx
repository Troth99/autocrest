import { Trans } from "@lingui/react/macro";
import { t } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
type Props = {
  description: string | null;
};

export default async function VehicleNotes({ description }: Props) {
  const i18n = await initLingui();
  return (
    <section className="section-card">
        <h2 className="text-lg font-semibold"><Trans>Notes</Trans></h2>
        <p className="mt-3 whitespace-pre-wrap section-description">
          {description?.trim() || t(i18n)`No notes added yet.`}
        </p>
    </section>
  );
}
