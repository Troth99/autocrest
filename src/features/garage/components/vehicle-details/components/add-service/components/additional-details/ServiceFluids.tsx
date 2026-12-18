import { Trans, useLingui } from "@lingui/react/macro";

import { useState } from "react";
import { FieldError } from "@/shared/components/FieldError/FieldError";
import type { Props } from "@/features/garage/types/add-service-form";

export default function ServiceFluids({    errors,
}: Props) {
  const { t } = useLingui();
    const [fluidType, setFluidType] = useState("");
    return (
        <fieldset className="space-y-4 service-detail-group">
            <legend className="px-2 text-sm font-semibold">
                <Trans>Fluids used</Trans>
            </legend>

            <div className="grid gap-2">
                <label htmlFor="fluid-type" className="text-sm">
                    <Trans>Fluid type</Trans>
                </label>
                <select id="fluid-type" name="fluidType" value={fluidType} onChange={(event) => setFluidType(event.target.value)} className="form-select">
                    <option value=""><Trans>Select fluid</Trans></option>
                    <option value="engine-oil"><Trans>Engine oil</Trans></option>
                    <option value="transmission-oil"><Trans>Transmission oil</Trans></option>
                    <option value="gear-oil"><Trans>Gear / differential oil</Trans></option>
                    <option value="power-steering-fluid"><Trans>Power steering fluid</Trans></option>
                    <option value="brake-fluid"><Trans>Brake fluid</Trans></option>
                    <option value="coolant"><Trans>Coolant</Trans></option>
                    <option value="other"><Trans>Other</Trans></option>
                </select>
                <FieldError message={errors.fluidType} />
            </div>

            {fluidType === "other" && (
                <div className="grid gap-2">
                    <label htmlFor="custom-fluid-type" className="text-sm">
                        <Trans>Specify fluid *</Trans>
                    </label>
                    <input
                        data-slot="input"
                        id="custom-fluid-type"
                        type="text"
                        required
                        pattern={".*\\S.*"}
                        title={t`Enter the fluid type.`}
                        placeholder={t`Enter the fluid type`}
                        className="native-input"
                        name="customFluidType"
                    />
                    <FieldError message={errors.customFluidType} />
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                    <label htmlFor="fluid-specification" className="text-sm">
                        <Trans>Brand / specification</Trans>
                    </label>
                    <input data-slot="input"
                        id="fluid-specification" name="fluidSpecification"
                        type="text"
                        placeholder={t`e.g. 5W-30, manufacturer approval`}
                        className="native-input"
                    />
                    <FieldError message={errors.fluidSpecification} />
                </div>

                <div className="grid gap-2">
                    <label htmlFor="fluid-quantity" className="text-sm">
                        <Trans>Quantity (litres)</Trans>
                    </label>
                    <input data-slot="input"
                        id="fluid-quantity" name="fluidQuantity"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="4.50"
                        className="native-input"
                    />
                    <FieldError message={errors.fluidQuantity} />
                </div>
            </div>
        </fieldset>
    );
}
