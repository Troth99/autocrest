import { Trans, useLingui } from "@lingui/react/macro";

import { useState } from "react";
import { FieldError } from "@/shared/components/FieldError/FieldError";
import type { Props } from "@/features/garage/types/add-service-form";


export default function ServiceDetails({    errors,
}: Props) {
  const { t } = useLingui();
    const [serviceType, setServiceType] = useState("");
    const [visitReason, setVisitReason] = useState("");

    return (
        <>
            <h2 className="section-title"><Trans>Service details</Trans></h2>

            <div className="grid items-start gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                    <label htmlFor="service-type" className="form-field-label">
                        <Trans>Service type *</Trans>
                    </label>
                    <select id="service-type" className="form-select" name="serviceType" value={serviceType} onChange={(event) => setServiceType(event.target.value)}>
                        <option value=""><Trans>Select service</Trans></option>
                        <option value="oil"><Trans>Oil & filters</Trans></option>
                        <option value="brakes"><Trans>Brakes</Trans></option>
                        <option value="tires"><Trans>Tyres & wheels</Trans></option>
                        <option value="battery"><Trans>Battery</Trans></option>
                        <option value="timing"><Trans>Timing belt / chain</Trans></option>
                        <option value="transmission"><Trans>Transmission & clutch</Trans></option>
                        <option value="drivetrain"><Trans>Drivetrain & differential</Trans></option>
                        <option value="suspension"><Trans>Suspension & steering</Trans></option>
                        <option value="air-conditioning"><Trans>Air conditioning</Trans></option>
                        <option value="cooling"><Trans>Cooling system</Trans></option>
                        <option value="electrical"><Trans>Electrical system</Trans></option>
                        <option value="engine"><Trans>Engine repair</Trans></option>
                        <option value="exhaust"><Trans>Exhaust system</Trans></option>
                        <option value="bodywork"><Trans>Bodywork & accessories</Trans></option>
                        <option value="other"><Trans>Other</Trans></option>
                    </select>
                    <FieldError message={errors.serviceType} />
                    {serviceType === "other" && (
                        <div className="grid gap-2">
                            <label htmlFor="custom-service-type" className="form-field-label">
                                <Trans>Specify service *</Trans>
                            </label>
                            <input
                                data-slot="input"
                                id="custom-service-type"
                                type="text"
                                required
                                pattern={".*\\S.*"}
                                title={t`Enter a service description.`}
                                placeholder={t`Describe the service`}
                                className="native-input"
                                name="customServiceType"
                            />
                            <FieldError message={errors.customServiceType} />
                        </div>
                    )}
                </div>

                <div className="grid gap-2">
                    <label htmlFor="visit-reason" className="form-field-label" >
                        <Trans>Reason for visit</Trans>
                    </label>
                    <select id="visit-reason" className="form-select" name="visitReason" value={visitReason} onChange={(event) => setVisitReason(event.target.value)}>
                        <option value=""><Trans>Select reason</Trans></option>
                        <option value="scheduled"><Trans>Scheduled maintenance</Trans></option>
                        <option value="repair"><Trans>Repair</Trans></option>
                        <option value="diagnostics"><Trans>Diagnostics</Trans></option>
                        <option value="recall"><Trans>Manufacturer recall</Trans></option>
                        <option value="other"><Trans>Other</Trans></option>
                    </select>
                    <FieldError message={errors.visitReason} />
                    {visitReason === "other" && (
                        <div className="grid gap-2">
                            <label htmlFor="custom-visit-reason" className="form-field-label">
                                <Trans>Specify reason *</Trans>
                            </label>
                            <input
                                data-slot="input"
                                id="custom-visit-reason"
                                type="text"
                                required
                                pattern={".*\\S.*"}
                                title={t`Enter a reason for the visit.`}
                                placeholder={t`Describe the reason for your visit`}
                                className="native-input"
                                name="customVisitReason"
                            />
                            <FieldError message={errors.customVisitReason} />
                        </div>
                    )}
                </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                    <label htmlFor="service-date" className="form-field-label">
                        <Trans>Date *</Trans>
                    </label>
                    <input data-slot="input"
                        id="service-date"
                        type="date"
                        className="native-input"
                        name="serviceDate"
                    />
                    <FieldError message={errors.serviceDate} />
                </div>

                <div className="grid gap-2">
                    <label htmlFor="service-mileage" className="form-field-label">
                        <Trans>Mileage (km) *</Trans>
                    </label>
                    <input data-slot="input"
                        id="service-mileage"
                        type="number"
                        min="0"
                        step="1"
                        placeholder="150000"
                        className="native-input"
                        name="mileageKm"
                    />
                    <FieldError message={errors.mileageKm} />
                </div>
            </div>
            <div className="grid gap-2">
                <label htmlFor="service-provider" className="form-field-label">
                    <Trans>Workshop / mechanic</Trans>
                </label>
                <input data-slot="input"
                    id="service-provider"
                    type="text"
                    placeholder={t`Workshop name or DIY`}
                    className="native-input"
                    name="provider"
                />
                <FieldError message={errors.provider} />
            </div>

            <div className="grid gap-2">
                <label htmlFor="service-work" className="form-field-label">
                    <Trans>Work performed</Trans>
                </label>
                <textarea
                    id="service-work"
                    rows={3}
                    placeholder={t`Describe what was checked, repaired or replaced.`}
                    className="form-textarea"
                    name="workPerformed"
                />
                <FieldError message={errors.workPerformed} />
            </div>

        </>
    )
}
