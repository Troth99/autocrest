import { Trans, useLingui } from "@lingui/react/macro";

import { FieldError } from "@/shared/components/FieldError/FieldError";
import ServiceReplacedPart from "./ServiceReplacedPart";
import ServiceFluids from "./ServiceFluids";
import ServiceWarranty from "./ServiceWarranty";
import type { Props } from "@/features/garage/types/add-service-form";

export default function ServiceAdditionalDetails({
  errors,
}: Props) {
  const { t } = useLingui();
  return (
    <details className="content-card vehicle-form-section">
      <summary className="cursor-pointer text-sm font-semibold">
        <Trans>Additional details (optional)</Trans>
      </summary>

      <p className="mt-2 text-xs text-muted">
        <Trans>Add parts, fluids, warranty information or notes when you need them.</Trans>
      </p>

      <div className="mt-5 space-y-5">
        <div className="grid gap-2">
          <label htmlFor="service-symptoms" className="form-field-label">
            <Trans>Symptoms before service</Trans>
          </label>
          <textarea
            id="service-symptoms"
            rows={2}
            placeholder={t`e.g. Noise when braking, oil leak...`}
            className="form-textarea"
            name="symptoms"
          />
          <FieldError message={errors.symptoms} />
        </div>

        <ServiceReplacedPart errors={errors} />

        <ServiceFluids errors={errors} />

        <div className="grid gap-2">
          <label htmlFor="service-result" className="form-field-label">
            <Trans>Service outcome</Trans>
          </label>
          <select
            id="service-result"
            className="form-select"
            name="serviceOutcome"
          >
            <option value=""><Trans>Select outcome</Trans></option>
            <option value="completed">
              <Trans>Completed — no further work needed</Trans>
            </option>
            <option value="partial"><Trans>Partially resolved</Trans></option>
            <option value="follow-up"><Trans>Follow-up visit needed</Trans></option>
          </select>
          <FieldError message={errors.serviceOutcome} />
        </div>

        <div className="grid gap-2">
          <label htmlFor="service-reference" className="form-field-label">
            <Trans>Invoice / work order number</Trans>
          </label>
          <input
            data-slot="input"
            id="service-reference"
            type="text"
            placeholder={t`e.g. INV-2026-001`}
            className="native-input"
            name="invoiceNumber"
          />
          <FieldError message={errors.invoiceNumber} />
        </div>

        <ServiceWarranty errors={errors} />

        <div className="grid gap-2">
          <label htmlFor="recommended-work" className="form-field-label">
            <Trans>Recommended future repairs</Trans>
          </label>
          <textarea
            id="recommended-work"
            name="recommendedWork"
            rows={2}
            placeholder={t`e.g. Replace front brake discs at the next visit.`}
            className="form-textarea"
          />
          <FieldError message={errors.recommendedWork} />
        </div>

        <div className="grid gap-2">
          <label htmlFor="service-notes" className="form-field-label">
            <Trans>Additional notes</Trans>
          </label>
          <textarea
            id="service-notes"
            name="notes"
            rows={3}
            placeholder={t`Any other details you want to keep.`}
            className="form-textarea"
          />
          <FieldError message={errors.notes} />
        </div>
      </div>
    </details>
  );
}
