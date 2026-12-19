import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
const steps = [
  {
    title: msg`Add your vehicle`,
    description: msg`Create a home for each vehicle with the key details.`,
  },
  {
    title: msg`Record the work`,
    description: msg`Add services, repairs and costs as they happen.`,
  },
  {
    title: msg`See what comes next`,
    description: msg`Keep track of upcoming service and stay in control.`,
  },
];

export default async function HowItWorksSection() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="marketing-section"
    >
      <h2 id="how-it-works-title" className="marketing-section-title">
        <Trans>From scattered records to a story.</Trans>
      </h2>
      <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-0">
        {steps.map(({ title, description }, index) => (
          <li key={t(title)} className="relative px-4 text-center">
            {index < steps.length - 1 && (
              <span
                className="absolute left-[calc(50%+2rem)] right-[calc(-50%+2rem)] top-4 hidden h-px bg-info-border md:block"
                aria-hidden="true"
              />
            )}
            <span
              className="relative mx-auto flex size-8 items-center justify-center rounded-full border border-info bg-background text-sm font-semibold text-accent-text"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <h3 className="mt-3 text-lg font-semibold text-text-primary">
              {t(title)}
            </h3>
            <p className="marketing-copy mx-auto mt-1 max-w-xs">
              {t(description)}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
