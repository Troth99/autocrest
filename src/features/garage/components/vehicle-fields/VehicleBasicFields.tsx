import { Trans, useLingui } from "@lingui/react/macro";

import type { Vehicle } from "@/features/garage/types/vehicle";
import type { ReactNode } from "react";
import VehicleMakeModelFields, { type VehicleMakeModelProps } from "@/features/garage/components/vehicle-fields/VehicleMakeModelFields";
import VehicleFieldError from "@/features/garage/components/add-vehicle/components/VehicleFieldError";

type Props = { defaultValues?: Vehicle; } & (VehicleMakeModelProps | {
  onClearFieldError?: VehicleMakeModelProps["onClearFieldError"];
  errors: VehicleMakeModelProps["errors"];
  makeModelFields: ReactNode;
});

export default function VehicleBasicFields(props: Props) {
  const { t } = useLingui();
  const { errors, defaultValues, onClearFieldError } = props;
  return (
    <fieldset className="content-card vehicle-form-section">
      <legend className="sr-only"><Trans>Basic information</Trans></legend>
      <h2 className="section-title"><Trans>Basic information</Trans></h2>
      <p className="mt-1 text-sm text-muted">
        <Trans>The essentials that identify your vehicle.</Trans>
      </p>
      <div className="vehicle-fields-grid">
        {"makeModelFields" in props ? props.makeModelFields : <VehicleMakeModelFields
          {...props}
        />}
        <label
          htmlFor="manufactureYear"
          className="form-field"
        >
          <span><Trans>Manufacture year *</Trans></span>
          <input
            data-slot="input"
            className="native-input"
            id="manufactureYear"
            name="manufactureYear"
            onInput={() => onClearFieldError?.("manufactureYear")}
            defaultValue={defaultValues?.manufactureYear ?? ""}
            type="number"
            aria-required="true"
            placeholder={t`e.g. 2020`}
            min={0}
            aria-invalid={Boolean(errors.manufactureYear)}
            aria-describedby={errors.manufactureYear ? "manufactureYear-error" : undefined}
          />
          <VehicleFieldError
            field="manufactureYear"
            message={errors.manufactureYear}
          />
        </label>

        <label
          htmlFor="trim"
          className="form-field"
        >
          <span><Trans>Trim / variant</Trans></span>
          <input
            data-slot="input"
            className="native-input"
            id="trim"
            name="trim"
            onInput={() => onClearFieldError?.("trim")}
            defaultValue={defaultValues?.trim ?? ""}
            type="text"
            placeholder={t`e.g. 1.8 Hybrid Design`}
            aria-invalid={Boolean(errors.trim)}
            aria-describedby={errors.trim ? "trim-error" : undefined}
          />
          <VehicleFieldError
            field="trim"
            message={errors.trim}
          />
        </label>

        <label
          htmlFor="nickname"
          className="form-field"
        >
          <span><Trans>Nickname</Trans></span>
          <input
            data-slot="input"
            className="native-input"
            id="nickname"
            name="nickname"
            onInput={() => onClearFieldError?.("nickname")}
            defaultValue={defaultValues?.nickname ?? ""}
            type="text"
            placeholder={t`A name for your vehicle`}
            aria-invalid={Boolean(errors.nickname)}
            aria-describedby={errors.nickname ? "nickname-error" : undefined}
          />
          <VehicleFieldError
            field="nickname"
            message={errors.nickname}
          />
        </label>

        <label
          htmlFor="vehicleUse"
          className="form-field"
        >
          <span><Trans>Vehicle use</Trans></span>
          <select
            aria-invalid={Boolean(errors.vehicleUse)}
            aria-describedby={errors.vehicleUse ? "vehicleUse-error" : undefined}
            id="vehicleUse"
            name="vehicleUse"
            onInput={() => onClearFieldError?.("vehicleUse")}
            defaultValue={defaultValues?.vehicleUse ?? ""}
            className="form-select"
          >
            <option
              value=""
            >
              <Trans>Not specified</Trans>
            </option>
            <option
              value="personal"
            >
              <Trans>Personal</Trans>
            </option>
            <option
              value="business"
            >
              <Trans>Business</Trans>
            </option>
            <option
              value="mixed"
            >
              <Trans>Mixed</Trans>
            </option>
          </select>
          <VehicleFieldError
            field="vehicleUse"
            message={errors.vehicleUse}
          />
        </label>
      </div>
    </fieldset>
  );
}
