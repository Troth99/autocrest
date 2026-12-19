import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import Link from "next/link";
import { ArrowLeft, Sparkles, Clock3 } from "lucide-react";

type ComingSoonProps = {
  title?: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
};

export default async function ComingSoon({
  title,
  description,
  backHref,
  backLabel,
}: ComingSoonProps) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <section className="coming-soon-panel">
      <div
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-accent/70 to-transparent"
        aria-hidden="true"
      />
      <div className="coming-soon-icon">
        <Sparkles
          className="size-14 stroke-[1.25] text-info"
          aria-hidden="true"
        />
        <span className="coming-soon-badge">
          <Clock3 className="size-5" aria-hidden="true" />
        </span>
      </div>
      <span className="eyebrow">
        <Trans>Coming soon</Trans>
      </span>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        {title ?? t(msg`Something new is on the way`)}
      </h1>
      <p className="section-description mx-auto mt-4 max-w-sm">
        {description ??
          t(
            msg`We’re working on this feature. Check back soon to see what’s new.`,
          )}
      </p>
      {backHref && (
        <Link href={backHref} className="coming-soon-action">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {backLabel ?? t(msg`Go back`)}
        </Link>
      )}
    </section>
  );
}
