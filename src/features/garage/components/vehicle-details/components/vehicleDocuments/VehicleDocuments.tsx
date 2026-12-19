import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { FileText, FileUp } from "lucide-react";

export default async function VehicleDocuments() {
  await initLingui();
  return (
    <section
      aria-labelledby="vehicle-documents-heading"
      className="section-card min-w-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="vehicle-documents-heading" className="text-lg font-semibold">
          <Trans>Documents</Trans>
        </h2>
        <button type="button" disabled className="vehicle-detail-action">
          <FileUp className="size-4" aria-hidden="true" />{" "}
          <Trans>Upload document</Trans>
        </button>
      </div>
      <div className="flex items-start gap-3 border-b border-line py-6">
        <FileText
          className="mt-1 size-5 shrink-0 text-accent"
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-medium">
            <Trans>Vehicle documents, together.</Trans>
          </p>
          <p className="mt-1 text-sm leading-6 text-text-secondary">
            <Trans>
              A place for insurance, inspections and other vehicle documents is
              coming soon.
            </Trans>
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-text-secondary">
        <Trans>Coming soon</Trans>
      </p>
    </section>
  );
}
