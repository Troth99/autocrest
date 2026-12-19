import { Trans, useLingui } from "@lingui/react/macro";

import type { ChangeEvent } from "react";
import VehicleFieldError from "@/features/garage/components/add-vehicle/components/VehicleFieldError";
import type { VehicleFormErrors } from "@/features/garage/types/add-vehicle-form";
import type { VehicleDocumentFieldProps } from "@/features/garage/types/vehicle-document-form";

type Props = VehicleDocumentFieldProps & {
  errors: VehicleFormErrors;
};

export default function VehicleTechnicalFields({
  onClearFieldError,
  values,
  onFieldChange,
  defaultValues,
  errors,
}: Props) {
  const { t } = useLingui();
  function handleFuelTypeChange(event: ChangeEvent<HTMLSelectElement>) {
    onFieldChange?.("fuelType", event.target.value);
    onClearFieldError?.("fuelType");
  }

  function handleEngineCcChange(event: ChangeEvent<HTMLInputElement>) {
    onFieldChange?.("engineCc", event.target.value);
  }

  function handlePowerHpChange(event: ChangeEvent<HTMLInputElement>) {
    onFieldChange?.("powerHp", event.target.value);
  }

  function handleEuroStandardChange(event: ChangeEvent<HTMLSelectElement>) {
    onFieldChange?.("euroStandard", event.target.value);
  }

  function handleColourChange(event: ChangeEvent<HTMLInputElement>) {
    onFieldChange?.("colour", event.target.value);
  }

  function handleSeatsChange(event: ChangeEvent<HTMLInputElement>) {
    onFieldChange?.("seats", event.target.value);
  }

  return (
    <fieldset className="content-card vehicle-form-section">
      <legend className="sr-only">
        <Trans>Technical specifications</Trans>
      </legend>
      <h2 className="section-title">
        <Trans>Technical specifications</Trans>
      </h2>
      <p className="mt-1 text-sm text-muted">
        <Trans>
          Engine, drivetrain and appearance. Leave unknown details blank.
        </Trans>
      </p>

      <div className="vehicle-fields-grid">
        <label htmlFor="fuelType" className="form-field">
          <span>
            <Trans>Fuel type *</Trans>
          </span>
          <select
            aria-invalid={Boolean(errors.fuelType)}
            aria-describedby={errors.fuelType ? "fuelType-error" : undefined}
            id="fuelType"
            aria-required="true"
            name="fuelType"
            value={values?.fuelType}
            defaultValue={values ? undefined : (defaultValues?.fuelType ?? "")}
            onChange={handleFuelTypeChange}
            className="form-select"
          >
            <option value="">
              <Trans>Choose a fuel type</Trans>
            </option>
            <option value="petrol">
              <Trans>Petrol</Trans>
            </option>
            <option value="diesel">
              <Trans>Diesel</Trans>
            </option>
            <option value="electric">
              <Trans>Electric</Trans>
            </option>
            <option value="hybrid">
              <Trans>Hybrid</Trans>
            </option>
            <option value="plug_in_hybrid">
              <Trans>Plug-in hybrid</Trans>
            </option>
            <option value="lpg">
              <Trans>LPG</Trans>
            </option>
            <option value="cng">
              <Trans>CNG</Trans>
            </option>
            <option value="other">
              <Trans>Other</Trans>
            </option>
          </select>
          <VehicleFieldError field="fuelType" message={errors.fuelType} />
        </label>

        <label htmlFor="transmission" className="form-field">
          <span>
            <Trans>Transmission *</Trans>
          </span>
          <select
            aria-invalid={Boolean(errors.transmission)}
            aria-describedby={
              errors.transmission ? "transmission-error" : undefined
            }
            id="transmission"
            aria-required="true"
            name="transmission"
            onInput={() => onClearFieldError?.("transmission")}
            defaultValue={
              values ? undefined : (defaultValues?.transmission ?? "")
            }
            className="form-select"
          >
            <option value="">
              <Trans>Choose a transmission</Trans>
            </option>
            <option value="manual">
              <Trans>Manual</Trans>
            </option>
            <option value="automatic">
              <Trans>Automatic</Trans>
            </option>
            <option value="semi_automatic">
              <Trans>Semi-automatic</Trans>
            </option>
          </select>
          <VehicleFieldError
            field="transmission"
            message={errors.transmission}
          />
        </label>

        <label htmlFor="drivetrain" className="form-field">
          <span>
            <Trans>Drivetrain</Trans>
          </span>
          <select
            aria-invalid={Boolean(errors.drivetrain)}
            aria-describedby={
              errors.drivetrain ? "drivetrain-error" : undefined
            }
            id="drivetrain"
            name="drivetrain"
            onInput={() => onClearFieldError?.("drivetrain")}
            defaultValue={
              values ? undefined : (defaultValues?.drivetrain ?? "")
            }
            className="form-select"
          >
            <option value="">
              <Trans>Not specified</Trans>
            </option>
            <option value="fwd">
              <Trans>FWD</Trans>
            </option>
            <option value="rwd">
              <Trans>RWD</Trans>
            </option>
            <option value="awd">
              <Trans>AWD</Trans>
            </option>
            <option value="4wd">
              <Trans>4WD</Trans>
            </option>
          </select>
          <VehicleFieldError field="drivetrain" message={errors.drivetrain} />
        </label>

        <label htmlFor="engineCc" className="form-field">
          <span>
            <Trans>Engine capacity (cc)</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="engineCc"
            name="engineCc"
            onInput={() => onClearFieldError?.("engineCc")}
            value={values?.engineCc}
            defaultValue={values ? undefined : (defaultValues?.engineCc ?? "")}
            onChange={handleEngineCcChange}
            type="number"
            placeholder={t`e.g. 1798`}
            min={1}
            aria-invalid={Boolean(errors.engineCc)}
            aria-describedby={errors.engineCc ? "engineCc-error" : undefined}
          />
          <VehicleFieldError field="engineCc" message={errors.engineCc} />
        </label>

        <label htmlFor="powerHp" className="form-field">
          <span>
            <Trans>Power (hp)</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="powerHp"
            name="powerHp"
            onInput={() => onClearFieldError?.("powerHp")}
            value={values?.powerHp}
            defaultValue={values ? undefined : (defaultValues?.powerHp ?? "")}
            onChange={handlePowerHpChange}
            type="number"
            placeholder={t`e.g. 122`}
            min={1}
            step={1}
            aria-invalid={Boolean(errors.powerHp)}
            aria-describedby={errors.powerHp ? "powerHp-error" : undefined}
          />
          <VehicleFieldError field="powerHp" message={errors.powerHp} />
        </label>

        <label htmlFor="euroStandard" className="form-field">
          <span>
            <Trans>Emissions standard</Trans>
          </span>
          <select
            aria-invalid={Boolean(errors.euroStandard)}
            aria-describedby={
              errors.euroStandard ? "euroStandard-error" : undefined
            }
            id="euroStandard"
            name="euroStandard"
            onInput={() => onClearFieldError?.("euroStandard")}
            value={values?.euroStandard}
            defaultValue={
              values ? undefined : (defaultValues?.euroStandard ?? "")
            }
            onChange={handleEuroStandardChange}
            className="form-select"
          >
            <option value="">
              <Trans>Not specified</Trans>
            </option>
            <option value="euro_1">
              <Trans>Euro 1</Trans>
            </option>
            <option value="euro_2">
              <Trans>Euro 2</Trans>
            </option>
            <option value="euro_3">
              <Trans>Euro 3</Trans>
            </option>
            <option value="euro_4">
              <Trans>Euro 4</Trans>
            </option>
            <option value="euro_5">
              <Trans>Euro 5</Trans>
            </option>
            <option value="euro_6">
              <Trans>Euro 6</Trans>
            </option>
          </select>
          <VehicleFieldError
            field="euroStandard"
            message={errors.euroStandard}
          />
        </label>

        <label htmlFor="colour" className="form-field">
          <span>
            <Trans>Colour</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="colour"
            name="colour"
            onInput={() => onClearFieldError?.("colour")}
            value={values?.colour}
            defaultValue={values ? undefined : (defaultValues?.colour ?? "")}
            aria-invalid={Boolean(errors.colour)}
            aria-describedby={errors.colour ? "colour-error" : undefined}
            onChange={handleColourChange}
          />
          <VehicleFieldError field="colour" message={errors.colour} />
        </label>

        <label htmlFor="seats" className="form-field">
          <span>
            <Trans>Seats</Trans>
          </span>
          <input
            data-slot="input"
            className="native-input"
            id="seats"
            name="seats"
            onInput={() => onClearFieldError?.("seats")}
            type="number"
            min={1}
            step={1}
            value={values?.seats}
            defaultValue={values ? undefined : (defaultValues?.seats ?? "")}
            aria-invalid={Boolean(errors.seats)}
            aria-describedby={errors.seats ? "seats-error" : undefined}
            onChange={handleSeatsChange}
          />
          <VehicleFieldError field="seats" message={errors.seats} />
        </label>
      </div>
    </fieldset>
  );
}
