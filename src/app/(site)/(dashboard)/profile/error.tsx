"use client";

import { Trans } from "@lingui/react/macro";

import { Angry } from "lucide-react";

export default function Error() {
  return (
    <main className="page-shell flex min-h-[60vh] items-center justify-center">
      <section
        role="alert"
        aria-labelledby="profile-error-heading"
        className="section-card w-full max-w-md text-center"
      >
        <div className="error-page-icon">
          <Angry className="size-16" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <h1 id="profile-error-heading" className="section-title">
          <Trans>Your profile hit a speed bump.</Trans>
        </h1>
        <p className="section-description mt-2">
          <Trans>
            We couldn&apos;t load your details. Please try again later.
          </Trans>
        </p>
      </section>
    </main>
  );
}
