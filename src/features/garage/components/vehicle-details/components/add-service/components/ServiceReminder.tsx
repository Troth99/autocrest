import { Trans } from "@lingui/react/macro";

import { FieldError } from "@/shared/components/FieldError/FieldError";
import type { Props as VehicleAddServiceProps } from "@/features/garage/types/add-service-form";

export default function ServiceReminder({
  errors,
}: VehicleAddServiceProps) {
  return (
    <section
      aria-labelledby="next-service-reminder-heading"
      className="content-card vehicle-form-section"
    >
      <h2 id="next-service-reminder-heading" className="section-title">
        <Trans>Next service reminder (optional)</Trans>
      </h2>

      <p className="mt-2 text-xs text-muted">
        <Trans>Set a date, a mileage target, or both.</Trans>
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="next-service-date" className="text-sm">
            <Trans>Due date</Trans>
          </label>
          <input
            data-slot="input"
            id="next-service-date"
            name="nextServiceDate"
            type="date"
            className="native-input"
          />
          <FieldError message={errors.nextServiceDate} />
        </div>

        <div className="grid gap-2">
          <label htmlFor="next-service-mileage" className="text-sm">
            <Trans>Due at mileage (km)</Trans>
          </label>
          <input
            data-slot="input"
            id="next-service-mileage"
            name="nextServiceMileageKm"
            type="number"
            min="0"
            step="1"
            placeholder="160000"
            className="native-input"
          />
          <FieldError message={errors.nextServiceMileageKm} />
        </div>
      </div>
    </section>
  );
}
