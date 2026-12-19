import { Trans } from "@lingui/react/macro";

import Link from "next/link";

export default function VehicleFormHeader() {
  return (
    <>
      <Link
        href="/garrage"
        className="text-sm font-medium text-muted hover:text-text-primary"
      >
        <Trans>Back to my garage</Trans>
      </Link>
      <header className="mb-6 mt-4">
        <h1 className="text-3xl font-semibold tracking-tight text-text-primary">
          <Trans>Add your vehicle</Trans>
        </h1>
        <p className="mt-2 section-description">
          <Trans>
            Keep your vehicle&apos;s details together. Fields marked * are
            required.
          </Trans>
        </p>
      </header>
    </>
  );
}
