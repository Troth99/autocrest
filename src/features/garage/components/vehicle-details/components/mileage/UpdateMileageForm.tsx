"use client";

import {
  getVehicleDetailsMessage,
  getVehicleDetailsError,
} from "@/features/garage/utils/getVehicleDetailsMessage";

import { Trans, useLingui } from "@lingui/react/macro";

import { useId, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { updateVehicleMileage } from "@/features/garage/actions/vehicles.actions";
import { createUpdateMileageSchema } from "@/features/garage/validators/update-mileage-validator";
import OdometerPhotoScan from "./OdometerPhotoScan";
import UpdateMileageButtons from "./UpdateMileageButtons";

type MileageFields = {
  mileageKm: string;
  mileageRecordedAt: string;
  reason: string;
  confirmed: boolean;
};

type Props = {
  vehicleId: string;
  currentMileage: number;
  currentRecordedAt: string | null;
  isSaving: boolean;
  onSavingChange: (saving: boolean) => void;
  onSuccess: () => void;
  onCancel: () => void;
};

// Return the current local calendar date for the date input.
function today() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function UpdateMileageForm({
  vehicleId,
  currentMileage,
  currentRecordedAt,
  isSaving,
  onSavingChange,
  onSuccess,
  onCancel,
}: Props) {
  const { t, i18n } = useLingui();
  const router = useRouter();

  const [fields, setFields] = useState<MileageFields>(() => ({
    mileageKm: String(currentMileage),
    mileageRecordedAt: currentRecordedAt?.slice(0, 10) ?? today(),
    reason: "",
    confirmed: false,
  }));
  const [mode, setMode] = useState<"reading" | "correction" | "replacement">(
    "reading",
  );
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof MileageFields, string>>
  >({});
  const errorId = useId();

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;

    setError(null);
    const values = { ...fields, mode };
    const validation = createUpdateMileageSchema(
      currentMileage,
      currentRecordedAt,
    ).safeParse(values);
    const errors: typeof fieldErrors = {};

    if (!validation.success) {
      for (const issue of validation.error.issues) {
        const field = issue.path[0] as keyof typeof errors;
        if (!errors[field]) errors[field] = issue.message;
      }
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    onSavingChange(true);

    try {
      const result = await updateVehicleMileage(vehicleId, values);
      if (result.error !== null) {
        setFieldErrors(result.fieldErrors ?? {});
        setError(
          getVehicleDetailsError(
            result.error,
            i18n,
            t`Could not update mileage.`,
          ),
        );
        return;
      }

      onSuccess();
      router.refresh();
    } catch (error) {
      setError(
        getVehicleDetailsError(
          error instanceof Error ? error.message : "",
          i18n,
          t`Could not update mileage.`,
        ),
      );
    } finally {
      onSavingChange(false);
    }
  }

  function handleFieldChange<K extends keyof MileageFields>(
    field: K,
    value: MileageFields[K],
  ) {
    setFields((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    if (field !== "confirmed") setError(null);
  }

  function handleModeChange(event: ChangeEvent<HTMLSelectElement>) {
    setMode(event.target.value as typeof mode);
    setFields((current) => ({ ...current, confirmed: false }));
    setFieldErrors({});
    setError(null);
  }

  function handleReadingDetected(mileageKm: number) {
    setFields((current) => ({
      ...current,
      mileageKm: String(mileageKm),
      mileageRecordedAt: today(),
    }));
    setFieldErrors((current) => ({ ...current, mileageKm: undefined }));
    setError(null);
  }

  function renderFieldError(field: keyof MileageFields) {
    const message = fieldErrors[field];
    return message ? (
      <span
        id={`${errorId}-${field}`}
        role="alert"
        className="text-sm text-destructive"
      >
        {getVehicleDetailsMessage(message, i18n)}
      </span>
    ) : null;
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="vehicle-form mt-5 grid gap-4"
    >
      <p className="text-sm text-muted">
        <Trans>
          Current mileage: {currentMileage.toLocaleString(i18n.locale)} km
        </Trans>
      </p>
      <OdometerPhotoScan
        disabled={isSaving}
        onReadingDetected={handleReadingDetected}
      />
      <label className="grid gap-2 text-sm">
        <Trans>Update type</Trans>
        <select
          className="form-select"
          value={mode}
          disabled={isSaving}
          onChange={handleModeChange}
        >
          <option value="reading">
            <Trans>New reading</Trans>
          </option>
          <option value="correction">
            <Trans>Correct an entry</Trans>
          </option>
          <option value="replacement">
            <Trans>Odometer replaced</Trans>
          </option>
        </select>
      </label>
      {mode !== "reading" && (
        <p className="text-sm text-muted">
          {mode === "replacement"
            ? t`Enter the replacement odometer reading. This may be lower and does not represent the vehicle’s total distance.`
            : t`Correct an incorrect reading or recorded date. Lower mileage and earlier dates are allowed.`}
        </p>
      )}

      <label className="grid gap-2 text-sm">
        <Trans>New mileage (km)</Trans>
        <input
          data-slot="input"
          className="native-input"
          type="number"
          min={mode === "reading" ? currentMileage : 0}
          max={2147483647}
          step={1}
          required
          value={fields.mileageKm}
          disabled={isSaving}
          aria-invalid={Boolean(fieldErrors.mileageKm)}
          aria-describedby={
            fieldErrors.mileageKm ? `${errorId}-mileageKm` : undefined
          }
          onChange={(event) =>
            handleFieldChange("mileageKm", event.target.value)
          }
        />
        {renderFieldError("mileageKm")}
      </label>

      <label className="grid gap-2 text-sm">
        <Trans>Recorded date</Trans>
        <input
          data-slot="input"
          className="native-input"
          type="date"
          required
          value={fields.mileageRecordedAt}
          disabled={isSaving}
          aria-invalid={Boolean(fieldErrors.mileageRecordedAt)}
          aria-describedby={
            fieldErrors.mileageRecordedAt
              ? `${errorId}-mileageRecordedAt`
              : undefined
          }
          onChange={(event) =>
            handleFieldChange("mileageRecordedAt", event.target.value)
          }
        />
        {renderFieldError("mileageRecordedAt")}
      </label>

      {mode !== "reading" && (
        <>
          <label className="grid gap-2 text-sm">
            <Trans>Reason</Trans>
            <textarea
              className="form-textarea"
              rows={3}
              maxLength={500}
              value={fields.reason}
              disabled={isSaving}
              aria-invalid={Boolean(fieldErrors.reason)}
              aria-describedby={
                fieldErrors.reason ? `${errorId}-reason` : undefined
              }
              onChange={(event) =>
                handleFieldChange("reason", event.target.value)
              }
            />
            {renderFieldError("reason")}
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={fields.confirmed}
              disabled={isSaving}
              className="mt-1 accent-accent"
              aria-invalid={Boolean(fieldErrors.confirmed)}
              aria-describedby={
                fieldErrors.confirmed ? `${errorId}-confirmed` : undefined
              }
              onChange={(event) =>
                handleFieldChange("confirmed", event.target.checked)
              }
            />
            <Trans>
              I confirm this adjustment replaces the current mileage reading and
              date.
            </Trans>
          </label>
          {renderFieldError("confirmed")}
        </>
      )}

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <UpdateMileageButtons onCancel={onCancel} />
    </form>
  );
}
