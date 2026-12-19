import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function WhyAutoCrestPage() {
  await initLingui();
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 text-text-primary sm:px-8 sm:py-16">
      <section aria-labelledby="why-autocrest-heading" className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          <Trans>About AutoCrest</Trans>
        </p>
        <h1 id="why-autocrest-heading" className="mt-5 marketing-page-title">
          <Trans>Vehicle ownership, better organised.</Trans>
        </h1>
        <p className="mt-6 text-lg leading-8 sm:text-xl">
          <Trans>
            One place for your vehicles, the work they need and the history you
            want to keep.
          </Trans>
        </p>
      </section>

      <section
        aria-labelledby="about-heading"
        className="mt-12 marketing-about-section"
      >
        <h2
          id="about-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          <Trans>Who we are</Trans>
        </h2>
        <div className="max-w-2xl space-y-4 text-lg leading-8 text-text-secondary">
          <p>
            <Trans>
              AutoCrest is a personal vehicle management platform. We help
              owners keep vehicle information, mileage, photos and service
              records organised in one digital garage.
            </Trans>
          </p>
          <p>
            <Trans>
              Whether you are checking your last service or updating a vehicle
              after a workshop visit, the information should be easy to find and
              simple to maintain.
            </Trans>
          </p>
        </div>
      </section>

      <section
        aria-labelledby="mission-heading"
        className="marketing-about-section"
      >
        <h2
          id="mission-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          <Trans>Why we built it</Trans>
        </h2>
        <div className="max-w-2xl space-y-4 text-lg leading-8 text-text-secondary">
          <p>
            <Trans>
              A service date on a receipt. A mileage reading in a photo.
              Important details you meant to write down. Over time, keeping
              track of a vehicle can become harder than it needs to be.
            </Trans>
          </p>
          <p>
            <Trans>
              AutoCrest brings those details together, so you can look back at
              completed work and see the next recommended service without
              piecing everything together from memory.
            </Trans>
          </p>
        </div>
      </section>

      <section
        aria-labelledby="approach-heading"
        className="marketing-about-section"
      >
        <h2
          id="approach-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          <Trans>What matters to us</Trans>
        </h2>
        <div className="max-w-2xl space-y-7">
          <div>
            <h3 className="text-xl font-semibold">
              <Trans>Useful records</Trans>
            </h3>
            <p className="mt-2 text-lg leading-8 text-text-secondary">
              <Trans>
                Save the details that help later: what was done, when it
                happened, the mileage and the cost.
              </Trans>
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">
              <Trans>Simple everyday use</Trans>
            </h3>
            <p className="mt-2 text-lg leading-8 text-text-secondary">
              <Trans>
                Start with the essentials and add more over time. Your garage
                should fit into ownership, without becoming another chore.
              </Trans>
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">
              <Trans>A personal garage</Trans>
            </h3>
            <p className="mt-2 text-lg leading-8 text-text-secondary">
              <Trans>
                Vehicle records belong to your account. Photos are stored
                privately, and optional two-factor authentication adds an extra
                sign-in check.
              </Trans>
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="future-heading"
        className="marketing-about-section"
      >
        <h2
          id="future-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          <Trans>Where we are heading</Trans>
        </h2>
        <p className="max-w-2xl text-lg leading-8 text-text-secondary">
          <Trans>
            We are building on vehicle details and service history, with plans
            for dedicated expense tracking, document storage and more reminders.
            The goal stays the same: make everyday ownership easier to manage.
          </Trans>
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-8">
        <p className="text-xl font-semibold">
          <Trans>Your vehicles. Your records. One garage.</Trans>
        </p>
        <Link
          href="/how-it-works"
          className="button-base button-primary gap-2 px-5 py-3"
        >
          <Trans>See how it works</Trans>{" "}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
