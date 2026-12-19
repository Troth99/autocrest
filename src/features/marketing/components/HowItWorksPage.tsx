import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function HowItWorksPage() {
  await initLingui();
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 text-text-primary sm:px-8 sm:py-16">
      <section aria-labelledby="how-it-works-heading" className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          <Trans>How it works</Trans>
        </p>
        <h1 id="how-it-works-heading" className="mt-5 marketing-page-title">
          <Trans>Keep track of your vehicle, one update at a time.</Trans>
        </h1>
        <p className="mt-6 text-lg leading-8 sm:text-xl">
          <Trans>
            Add your vehicle, record the work done and check when the next
            service is recommended.
          </Trans>
        </p>
      </section>

      <section
        aria-labelledby="add-vehicle-heading"
        className="mt-12 marketing-about-section"
      >
        <h2
          id="add-vehicle-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          <Trans>1. Add your vehicle</Trans>
        </h2>
        <div className="max-w-2xl space-y-4 text-lg leading-8 text-text-secondary">
          <p>
            <Trans>
              Save your vehicle details and add a photo. You can enter the
              information yourself or scan a registration document to help fill
              in the form. Review the scanned details before saving.
            </Trans>
          </p>
          <p>
            <Trans>
              If you manage more than one vehicle, choose a primary vehicle and
              find the others by make, model, nickname or registration plate.
            </Trans>
          </p>
        </div>
      </section>

      <section
        aria-labelledby="record-service-heading"
        className="marketing-about-section"
      >
        <h2
          id="record-service-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          <Trans>2. Record maintenance</Trans>
        </h2>
        <div className="max-w-2xl space-y-4 text-lg leading-8 text-text-secondary">
          <p>
            <Trans>
              After a service or repair, add the date, mileage and work
              performed. Include replaced parts, workshop details and parts and
              labour costs so you have a record of the visit.
            </Trans>
          </p>
          <p>
            <Trans>
              You can also update the vehicle mileage between services to keep
              the reading current.
            </Trans>
          </p>
        </div>
      </section>

      <section
        aria-labelledby="next-service-heading"
        className="marketing-about-section"
      >
        <h2
          id="next-service-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          <Trans>3. Check what is due</Trans>
        </h2>
        <div className="max-w-2xl space-y-4 text-lg leading-8 text-text-secondary">
          <p>
            <Trans>
              When adding a service record, include the next recommended service
              date or mileage. Those details appear on the vehicle page for you
              to refer to later.
            </Trans>
          </p>
          <p>
            <Trans>
              Your saved records stay together in the garage. You can look back
              at previous work or download a PDF summary of your vehicle
              details.
            </Trans>
          </p>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-8">
        <p className="text-xl font-semibold">
          <Trans>Ready to add your first vehicle?</Trans>
        </p>
        <Link
          href="/garrage"
          className="button-base button-primary gap-2 px-5 py-3"
        >
          <Trans>Open your garage</Trans>{" "}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
