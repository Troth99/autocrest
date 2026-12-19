import { Trans, useLingui } from "@lingui/react/macro";

import type { Vehicle } from "@/features/garage/types/vehicle";
import VehicleFieldError from "@/features/garage/components/add-vehicle/components/VehicleFieldError";
import type { VehicleFormErrors } from "@/features/garage/types/add-vehicle-form";

type Props = {
  onClearFieldError?: (field: keyof VehicleFormErrors) => void;
  errors: VehicleFormErrors;
  defaultValues?: Vehicle;
};

export default function VehiclePurchaseFields({
  onClearFieldError,
  errors,
  defaultValues,
}: Props) {
  const { t } = useLingui();
  return (
    <fieldset className="content-card vehicle-form-section">
      <legend className="sr-only">
        <Trans>Purchase details</Trans>
      </legend>
      <h2 className="section-title">
        <Trans>Purchase details</Trans>
      </h2>
      <p className="mt-1 text-sm text-muted">
        <Trans>Optional information about when you bought your vehicle.</Trans>
      </p>
      <div className="vehicle-fields-grid">
        <label htmlFor="purchaseDate" className="form-field">
          <span>
            <Trans>Purchase date</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="purchaseDate"
            name="purchaseDate"
            onInput={() => onClearFieldError?.("purchaseDate")}
            defaultValue={defaultValues?.purchaseDate ?? ""}
            type="date"
            aria-invalid={Boolean(errors.purchaseDate)}
            aria-describedby={
              errors.purchaseDate ? "purchaseDate-error" : undefined
            }
          />
          <VehicleFieldError
            field="purchaseDate"
            message={errors.purchaseDate}
          />
        </label>

        <label htmlFor="purchasePrice" className="form-field">
          <span>
            <Trans>Purchase price</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="purchasePrice"
            name="purchasePrice"
            onInput={() => onClearFieldError?.("purchasePrice")}
            defaultValue={defaultValues?.purchasePrice ?? ""}
            type="number"
            min={0}
            step="0.01"
            aria-invalid={Boolean(errors.purchasePrice)}
            aria-describedby={
              errors.purchasePrice ? "purchasePrice-error" : undefined
            }
          />
          <VehicleFieldError
            field="purchasePrice"
            message={errors.purchasePrice}
          />
        </label>

        <label htmlFor="purchaseCurrencyCode" className="form-field">
          <span>
            <Trans>Currency code</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="purchaseCurrencyCode"
            name="purchaseCurrencyCode"
            onInput={() => onClearFieldError?.("purchaseCurrencyCode")}
            defaultValue={defaultValues?.purchaseCurrencyCode ?? ""}
            type="text"
            placeholder={t`e.g. EUR`}
            aria-invalid={Boolean(errors.purchaseCurrencyCode)}
            aria-describedby={
              errors.purchaseCurrencyCode
                ? "purchaseCurrencyCode-error"
                : undefined
            }
          />
          <VehicleFieldError
            field="purchaseCurrencyCode"
            message={errors.purchaseCurrencyCode}
          />
        </label>
      </div>
    </fieldset>
  );
}
