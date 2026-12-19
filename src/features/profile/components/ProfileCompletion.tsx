import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Trans } from "@lingui/react/macro";

import type { ProfileCompletionProps } from "@/features/profile/types/ProfileCompletion.types";
import Link from "next/link";
import { ArrowRight, Check, Circle } from "lucide-react";

export default async function ProfileCompletion({
  user,
}: ProfileCompletionProps) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const fields = [
    { label: t(msg`Full name`), value: user.fullName },
    { label: t(msg`Username`), value: user.username },
    { label: t(msg`Profile photo`), value: user.avatarUrl },
    { label: t(msg`Phone number`), value: user.phone },
    { label: t(msg`City`), value: user.city },
    { label: t(msg`Bio`), value: user.bio },
  ];
  const steps = fields.map(({ label, value }) => ({
    label,
    complete: Boolean(value?.trim()),
    href: "/profile/edit",
  }));

  const completedCount = steps.filter((step) => step.complete).length;
  const percentage = Math.round((completedCount / steps.length) * 100);
  return (
    <section className="panel-card p-5" aria-labelledby="setup-heading">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="setup-heading" className="section-title">
            <Trans>Complete your profile</Trans>
          </h2>
          <p className="mt-1 field-description">
            <Trans>A few details to make AutoCrest yours.</Trans>
          </p>
        </div>
        <span className="rounded-lg bg-accent/10 px-2.5 py-1.5 text-sm font-semibold text-accent-text">
          {percentage}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={t(msg`Profile completion`)}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-4 h-2 overflow-hidden rounded-full bg-input"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">
        <Trans>
          {completedCount} of {steps.length} steps completed
        </Trans>
      </p>
      <ul className="mt-5 divide-y divide-line">
        {steps.map(({ label, complete, href }) => (
          <li key={label} className="flex items-center gap-3 py-3 text-sm">
            {complete ? (
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-text">
                <Check className="size-3.5" aria-hidden="true" />
              </span>
            ) : (
              <Circle
                className="mx-1 size-4 shrink-0 text-subtle"
                aria-hidden="true"
              />
            )}
            <span
              className={
                complete ? "text-muted" : "font-medium text-text-primary"
              }
            >
              {label}
            </span>
            {complete ? (
              <span className="sr-only">
                <Trans>Completed</Trans>
              </span>
            ) : (
              <Link
                href={href}
                aria-label={t(msg`Complete profile field: ${label}`)}
                className="profile-completion-link"
              >
                <Trans>Add</Trans>{" "}
                <ArrowRight className="size-3" aria-hidden="true" />
              </Link>
            )}
          </li>
        ))}
      </ul>
      {percentage === 100 && (
        <p className="mt-4 rounded-xl bg-accent/10 p-3 text-sm text-accent-text">
          <Trans>Your profile is complete.</Trans>
        </p>
      )}
    </section>
  );
}
