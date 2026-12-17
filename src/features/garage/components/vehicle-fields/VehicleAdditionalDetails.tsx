import { Trans, useLingui } from "@lingui/react/macro";

import type { Vehicle } from "@/features/garage/types/vehicle";
import VehicleFieldError from "@/features/garage/components/add-vehicle/components/VehicleFieldError";
import type { VehicleFormErrors } from "@/features/garage/types/add-vehicle-form";

type Props = {
  onClearFieldError?: (field: keyof VehicleFormErrors) => void;
  errors: VehicleFormErrors;
  defaultValues?: Vehicle;
};

export default function VehiclAdditionalDetails({
  onClearFieldError,
  errors,
  defaultValues,
}: Props) {
  const { t } = useLingui();
  return (
    <fieldset className="content-card vehicle-form-section">
      <legend className="sr-only"><Trans>Additional details</Trans></legend>
      <h2 className="section-title"><Trans>Additional details</Trans></h2>
      <label
        htmlFor="description"
        className="mt-4 form-field"
      >
        <Trans>Description</Trans>
        <textarea
          id="description"
          name="description"
          onInput={() => onClearFieldError?.("description")}
          defaultValue={defaultValues?.description ?? ""}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
          rows={4}
          placeholder={t`Notes about your vehicle, modifications, or anything else you want to remember.`}
          className="form-textarea"
        />
        <VehicleFieldError
          field="description"
          message={errors.description}
        />
      </label>

      <label
        htmlFor="isPrimary"
        className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-text-secondary"
      >
        <input
          id="isPrimary"
          name="isPrimary"
          onInput={() => onClearFieldError?.("isPrimary")}
          defaultChecked={defaultValues?.isPrimary ?? false}
          type="checkbox"
          className="mt-1 size-4 cursor-pointer accent-info disabled:cursor-not-allowed"
        />
        <span>
          <Trans>Set as my primary vehicle</Trans>
          <span className="mt-1 block text-xs text-muted">
            <Trans>The vehicle you use most often.</Trans>
          </span>
        </span>
        <VehicleFieldError
          field="isPrimary"
          message={errors.isPrimary}
        />
      </label>
    </fieldset>
  );
}
