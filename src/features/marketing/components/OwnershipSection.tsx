import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { CarFront, FileText, Images } from "lucide-react";

const benefits = [
  {
    title: msg`Multiple vehicle types`,
    description: msg`Cars, motorcycles, ATVs, vans, trucks, campers, trailers, and more - all in one garage.`,
    icon: CarFront,
  },
  {
    title: msg`Private photos`,
    description: msg`Keep photos of your vehicle, work, and important details in one place.`,
    icon: Images,
  },
  {
    title: msg`Downloadable reports`,
    description: msg`Export service history, costs, and key details in a clear PDF.`,
    icon: FileText,
  },
];

export default async function OwnershipSection() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <section
      id="timeline"
      aria-labelledby="ownership-title"
      className="marketing-section"
    >
      <h2 id="ownership-title" className="marketing-section-title">
        <Trans>Built around your ownership.</Trans>
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {benefits.map(({ title, description, icon: Icon }) => (
          <article key={t(title)} className="section-card h-full">
            <Icon
              className="size-7 text-accent-text"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h3 className="mt-3 text-lg font-semibold text-text-primary">
              {t(title)}
            </h3>
            <p className="marketing-copy mt-1">{t(description)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
