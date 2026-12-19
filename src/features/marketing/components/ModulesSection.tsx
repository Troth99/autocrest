import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { CalendarDays, CarFront, Wrench } from "lucide-react";

const serviceHistory = [
  { title: msg`Oil & filter change`, dateTime: "2026-04-12" },
  { title: msg`Brake service`, dateTime: "2026-01-28" },
  { title: msg`Annual inspection`, dateTime: "2025-10-03" },
];

const vehicleDetails = [
  { label: msg`Make`, value: "BMW" },
  { label: msg`Model`, value: "530d Touring" },
  { label: msg`Year`, value: "2021" },
];

export default async function ModulesSection() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <section
      id="modules"
      aria-labelledby="modules-title"
      className="marketing-section"
    >
      <h2 id="modules-title" className="marketing-section-title">
        <Trans>A clearer picture of every vehicle.</Trans>
      </h2>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <article className="section-card h-full">
          <div className="flex items-start gap-3">
            <CalendarDays
              className="mt-0.5 size-7 shrink-0 text-accent-text"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-semibold">
                <Trans>Service history timeline</Trans>
              </h3>
              <p className="marketing-copy mt-1">
                <Trans>
                  A clear, chronological record of every service, repair and
                  update.
                </Trans>
              </p>
            </div>
          </div>
          <ol className="mt-4">
            {serviceHistory.map(({ title, dateTime }, index) => (
              <li
                key={t(title)}
                className="relative grid grid-cols-[0.75rem_minmax(0,1fr)_auto] items-center gap-3 py-2.5"
              >
                {index < serviceHistory.length - 1 && (
                  <span
                    className="absolute bottom-[-50%] left-[0.34375rem] top-1/2 w-px bg-border-input"
                    aria-hidden="true"
                  />
                )}
                <span
                  className="relative flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span
                    className={`size-2.5 rounded-full border border-info ${index === 0 ? "bg-info" : "bg-panel"}`}
                  />
                </span>
                <span className="text-sm font-medium">{t(title)}</span>
                <time
                  dateTime={dateTime}
                  className="whitespace-nowrap text-xs text-muted"
                >
                  {i18n.date(new Date(`${dateTime}T00:00:00Z`), {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </li>
            ))}
          </ol>
        </article>

        <article className="section-card h-full">
          <div className="flex items-start gap-3">
            <CarFront
              className="mt-0.5 size-7 shrink-0 text-accent-text"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-semibold">
                <Trans>Vehicle details</Trans>
              </h3>
              <p className="marketing-copy mt-1">
                <Trans>
                  Keep the key information for each vehicle in one place.
                </Trans>
              </p>
            </div>
          </div>
          <dl className="mt-4 divide-y divide-line">
            {vehicleDetails.map(({ label, value }) => (
              <div
                key={t(label)}
                className="flex items-center justify-between gap-4 py-2.5 text-sm"
              >
                <dt className="text-muted">{t(label)}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="section-card h-full">
          <div className="flex items-start gap-3">
            <Wrench
              className="mt-0.5 size-7 shrink-0 text-accent-text"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-semibold">
                <Trans>Next service</Trans>
              </h3>
              <p className="marketing-copy mt-1">
                <Trans>
                  See what&apos;s due next and plan ahead with confidence.
                </Trans>
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-info-soft p-4">
            <CalendarDays
              className="mt-0.5 size-6 shrink-0 text-info"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div>
              <p className="text-lg font-semibold text-info">
                <Trans>Due in 4,800 km</Trans>
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                <Trans>Next service: Oil &amp; filter change</Trans>
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
