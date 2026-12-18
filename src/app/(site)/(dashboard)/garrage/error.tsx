"use client";

import { Trans } from "@lingui/react/macro";

import { Angry } from "lucide-react";

export default function Error() {
    return (
        <main className="page-shell flex min-h-[60vh] items-center justify-center">
            <section
                role="alert"
                aria-labelledby="garage-error-heading"
                className="section-card w-full max-w-md text-center"
            >
        <div className="error-page-icon">
          <Angry className="size-16" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h1 id="garage-error-heading" className="section-title">
          <Trans>Even garages have bad days.</Trans>
                </h1>
        <p className="section-description mt-2">
          <Trans>Yours won&apos;t start right now. Please try again later.</Trans>
        </p>
            </section>
        </main>
    );
}
