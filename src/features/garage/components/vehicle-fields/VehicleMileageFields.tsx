import { Trans, useLingui } from "@lingui/react/macro";

import type { Vehicle } from "@/features/garage/types/vehicle";
import VehicleFieldError from "@/features/garage/components/add-vehicle/components/VehicleFieldError";
import type { VehicleFormErrors } from "@/features/garage/types/add-vehicle-form";

type Props = {
  onClearFieldError?: (field: keyof VehicleFormErrors) => void;
  errors: VehicleFormErrors;
  defaultValues?: Vehicle;
};

export default function VehicleMileageFields({
  onClearFieldError,
  errors,
  defaultValues,
}: Props) {
  const { t } = useLingui();
  return (
    <fieldset className="content-card vehicle-form-section">
      <legend className="sr-only">
        <Trans>Mileage</Trans>
      </legend>
      <h2 className="section-title">
        <Trans>Mileage</Trans>
      </h2>
      <p className="mt-1 text-sm text-muted">
        <Trans>Your current odometer reading, in kilometres.</Trans>
      </p>
      <div className="vehicle-fields-grid">
        <label htmlFor="mileageKm" className="form-field">
          <span>
            <Trans>Current mileage (km) *</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="mileageKm"
            name="mileageKm"
            onInput={() => onClearFieldError?.("mileageKm")}
            defaultValue={defaultValues?.mileageKm ?? ""}
            type="number"
            placeholder={t`e.g. 85000`}
            min={0}
            aria-invalid={Boolean(errors.mileageKm)}
            aria-describedby={errors.mileageKm ? "mileageKm-error" : undefined}
          />
          <VehicleFieldError field="mileageKm" message={errors.mileageKm} />
        </label>

        <label htmlFor="mileageRecordedAt" className="form-field">
          <span>
            <Trans>Mileage recorded on</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="mileageRecordedAt"
            name="mileageRecordedAt"
            onInput={() => onClearFieldError?.("mileageRecordedAt")}
            defaultValue={defaultValues?.mileageRecordedAt ?? ""}
            type="date"
            aria-invalid={Boolean(errors.mileageRecordedAt)}
            aria-describedby={
              errors.mileageRecordedAt ? "mileageRecordedAt-error" : undefined
            }
          />
          <VehicleFieldError
            field="mileageRecordedAt"
            message={errors.mileageRecordedAt}
          />
        </label>
      </div>
    </fieldset>
  );
}
