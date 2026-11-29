import { FileText, FileUp } from "lucide-react";

export default function VehicleDocuments() {
  return (
    <section aria-labelledby="vehicle-documents-heading" className="section-card min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="vehicle-documents-heading" className="text-lg font-semibold">Documents</h2>
        <button type="button" disabled className="vehicle-detail-action">
          <FileUp className="size-4" aria-hidden="true" /> Upload document
        </button>
      </div>
      <div className="flex items-start gap-3 border-b border-line py-6">
        <FileText className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium">Vehicle documents, together.</p>
          <p className="mt-1 text-sm leading-6 text-text-secondary">A place for insurance, inspections and other vehicle documents is coming soon.</p>
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-text-secondary">Coming soon</p>
    </section>
  );
}
