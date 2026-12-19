import { Trans, useLingui } from "@lingui/react/macro";

import type { ChangeEvent } from "react";
import VehicleCatalogSelect from "@/features/garage/components/add-vehicle/components/VehicleCatalogSelect";
import VehicleFieldError from "@/features/garage/components/add-vehicle/components/VehicleFieldError";
import type { VehicleFormErrors } from "@/features/garage/types/add-vehicle-form";
import type { VehicleDocumentFieldProps } from "@/features/garage/types/vehicle-document-form";
import type {
  VehicleMake,
  VehicleModel,
} from "@/features/garage/types/vehicle-catalog";
import { getVehicleFormMessage } from "@/features/garage/utils/getVehicleFormMessage";

export type VehicleMakeModelProps = VehicleDocumentFieldProps & {
  errors: VehicleFormErrors;
  makes: VehicleMake[];
  selectedMake: string;
  onMakeChange: (makeId: string) => void;
  models: VehicleModel[];
  selectedModel: string;
  onModelChange: (modelId: string) => void;
  isLoadingModels: boolean;
  modelsError: string | null;
  onRetryModels: () => Promise<void>;
};

export default function VehicleMakeModelFields({
  onClearFieldError,
  errors,
  values,
  onFieldChange,
  makes,
  selectedMake,
  onMakeChange,
  models,
  selectedModel,
  onModelChange,
  isLoadingModels,
  modelsError,
  onRetryModels,
}: VehicleMakeModelProps) {
  const { t, i18n } = useLingui();

  function handleCustomMakeChange(event: ChangeEvent<HTMLInputElement>) {
    onFieldChange?.("customMake", event.target.value);
  }

  function handleCustomModelChange(event: ChangeEvent<HTMLInputElement>) {
    onFieldChange?.("customModel", event.target.value);
  }

  return (
    <>
      <div className="grid gap-2">
        <VehicleCatalogSelect
          id="make"
          name="makeId"
          label={t`Make`}
          options={makes}
          value={selectedMake}
          onChange={(value) => {
            onMakeChange(value);
            onClearFieldError?.("make");
          }}
          placeholder={t`Choose a make`}
          errorId={
            errors.make && selectedMake !== "other" ? "make-error" : undefined
          }
        />
        {selectedMake === "other" ? (
          <label htmlFor="custom-make" className="form-field">
            <Trans>Make name *</Trans>
            <input
              data-slot="input"
              className="native-input"
              id="custom-make"
              name="customMake"
              onInput={() => onClearFieldError?.("make")}
              value={values?.customMake}
              onChange={handleCustomMakeChange}
              placeholder={t`Enter your vehicle make`}
              aria-required="true"
              aria-invalid={Boolean(errors.make)}
              aria-describedby={errors.make ? "custom-make-error" : undefined}
            />
            <VehicleFieldError field="custom-make" message={errors.make} />
          </label>
        ) : (
          <VehicleFieldError field="make" message={errors.make} />
        )}
      </div>
      <div className="grid gap-2">
        {selectedMake === "other" ? (
          <label htmlFor="custom-model" className="form-field">
            <Trans>Model *</Trans>
            <input
              data-slot="input"
              className="native-input"
              id="custom-model"
              name="customModel"
              onInput={() => onClearFieldError?.("model")}
              value={values?.customModel}
              onChange={handleCustomModelChange}
              placeholder={t`Enter your vehicle model`}
              aria-required="true"
              aria-invalid={Boolean(errors.model)}
              aria-describedby={errors.model ? "custom-model-error" : undefined}
            />
            <VehicleFieldError field="custom-model" message={errors.model} />
          </label>
        ) : (
          <>
            <VehicleCatalogSelect
              key={selectedMake}
              id="model"
              name="modelId"
              label={t`Model`}
              options={models}
              value={selectedModel}
              onChange={(value) => {
                onModelChange(value);
                onClearFieldError?.("model");
              }}
              disabled={!selectedMake || isLoadingModels}
              placeholder={
                !selectedMake
                  ? t`Choose a make first`
                  : isLoadingModels
                    ? t`Loading models...`
                    : t`Choose a model`
              }
              errorId={
                modelsError
                  ? "model-catalog-error"
                  : errors.model && selectedModel !== "other"
                    ? "model-error"
                    : undefined
              }
            />
            {selectedModel === "other" ? (
              <label htmlFor="custom-model" className="form-field">
                <Trans>Model name *</Trans>
                <input
                  data-slot="input"
                  className="native-input"
                  id="custom-model"
                  name="customModel"
                  onInput={() => onClearFieldError?.("model")}
                  value={values?.customModel}
                  onChange={handleCustomModelChange}
                  placeholder={t`Enter your vehicle model`}
                  aria-required="true"
                  aria-invalid={Boolean(errors.model)}
                  aria-describedby={
                    errors.model ? "custom-model-error" : undefined
                  }
                />
                <VehicleFieldError
                  field="custom-model"
                  message={errors.model}
                />
              </label>
            ) : (
              <VehicleFieldError field="model" message={errors.model} />
            )}
          </>
        )}
        {modelsError && (
          <div
            id="model-catalog-error"
            role="alert"
            className="text-xs text-destructive"
          >
            <p>{getVehicleFormMessage(modelsError, i18n)}</p>
            <button
              type="button"
              onClick={onRetryModels}
              disabled={isLoadingModels}
              className="button-base button-secondary mt-2 px-3 py-1.5"
            >
              <Trans>Retry loading models</Trans>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
