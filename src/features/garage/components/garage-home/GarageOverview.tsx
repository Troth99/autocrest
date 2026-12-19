import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { CircleDot, FileCheck2, ReceiptText, Wrench } from "lucide-react";

export default async function GarageOverview() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const sections = [
    {
      title: t(msg`Service & maintenance`),
      icon: Wrench,
      description: t(
        msg`Keep repairs, oil changes and your next service together.`,
      ),
      items: [t(msg`Service history`), t(msg`Upcoming maintenance`)],
    },
    {
      title: t(msg`Tyre sets`),
      icon: CircleDot,
      description: t(
        msg`Track your summer and winter sets, sizes and tyre changes.`,
      ),
      items: [
        t(msg`Summer · Winter · All-season`),
        t(msg`Size, DOT & installation mileage`),
      ],
    },
    {
      title: t(msg`Documents & deadlines`),
      icon: FileCheck2,
      description: t(
        msg`Keep insurance, inspections and vehicle documents in one place.`,
      ),
      items: [t(msg`Insurance & inspection`), t(msg`Expiry reminders`)],
    },
    {
      title: t(msg`Invoices & expenses`),
      icon: ReceiptText,
      description: t(
        msg`Organise receipts and see what each vehicle costs to run.`,
      ),
      items: [
        t(msg`Fuel, repairs & other expenses`),
        t(msg`Receipts & invoices`),
      ],
    },
  ];

  return (
    <aside
      aria-labelledby="garage-tools-heading"
      className="xl:-mt-22 xl:border-l xl:border-line xl:pl-6"
    >
      <h2
        id="garage-tools-heading"
        className="text-xl font-semibold tracking-tight"
      >
        <Trans>Garage organiser</Trans>
      </h2>
      <p className="mb-5 mt-2 text-sm text-muted">
        <Trans>Everything for your vehicles, in one place.</Trans>
      </p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        {sections.map(({ title, icon: Icon, description, items }) => (
          <section
            key={title}
            className="content-card flex min-h-28 items-start gap-3 rounded-xl p-4"
            title={items.join(" · ")}
          >
            <Icon
              className="mt-1 size-7 shrink-0 stroke-[1.5] text-info"
              aria-hidden="true"
            />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-semibold text-text-primary">
                  {title}
                </h3>
                <span className="rounded-full bg-info-soft px-2 py-1 text-[9px] text-muted">
                  <Trans>Coming soon</Trans>
                </span>
              </div>
              <p className="mt-2 field-description">{description}</p>
              <span className="sr-only">{items.join(". ")}</span>
            </div>
          </section>
        ))}
      </div>
    </aside>
  );
}
