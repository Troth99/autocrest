"use client";
import { Trans, useLingui } from "@lingui/react/macro";
import Link from "next/link";
import AddExpenseButton from "./components/AddExpenseButton";
import { useEffect, useRef, useState } from "react";
import type { AddExpenseFormState } from "@/features/garage/types/add-expense.form";
import { FieldError } from "@/shared/components/FieldError/FieldError";
import { useRouter } from "next/navigation";
import { addVehicleExpense } from "@/features/garage/actions/vehicle-expenses.actions";

type Props = {
  vehicleId: string;
  returnHref?: string;
  onSavingChange?: (saving: boolean) => void;
};

export default function AddExpense({
  vehicleId,
  returnHref = `/vehicles/${vehicleId}`,
  onSavingChange,
}: Props) {
  const { t } = useLingui();
  const [errors, setErrors] = useState<AddExpenseFormState>({
    error: null,
    fieldErrors: {},
  });
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  const mounted = useRef(false);
  const saving = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  async function addExpenseHandler(formData: FormData): Promise<void> {
    if (saving.current) return;
    saving.current = true;
    setIsSaving(true);
    onSavingChange?.(true);
    let saved = false;
    try {
      const result = await addVehicleExpense(vehicleId, formData);

      if (!mounted.current) return;
      if (result.error || Object.keys(result.fieldErrors).length > 0) {
        setErrors(result);
        return;
      }
      saved = true;
      router.replace(returnHref);
      router.refresh();
    } catch {
      if (!mounted.current) return;
      setErrors({
        error: t`Could not save the expense. Please try again.`,
        fieldErrors: {},
      });
    } finally {
      if (mounted.current && !saved) {
        saving.current = false;
        setIsSaving(false);
        onSavingChange?.(false);
      }
    }
  }
  return (
    <form
      className="vehicle-form grid min-w-0 gap-5"
      onSubmit={async (event) => {
        event.preventDefault();
        await addExpenseHandler(new FormData(event.currentTarget));
      }}
      aria-busy={isSaving}
    >
      <p className="section-description">
        <Trans>
          Record fuel, insurance, parking and other costs for this vehicle.
        </Trans>
      </p>

      <fieldset disabled={isSaving} className="grid min-w-0 gap-4">
        <legend className="sr-only">
          <Trans>Expense details</Trans>
        </legend>

        <div className="grid gap-2">
          <label htmlFor="expense-title" className="form-field-label">
            <Trans>Expense name</Trans>
          </label>
          <input
            data-slot="input"
            id="expense-title"
            name="title"
            className="native-input"
            placeholder={t`e.g. Annual insurance`}
            maxLength={120}
            aria-invalid={Boolean(errors.fieldErrors.title)}
            aria-describedby={
              errors.fieldErrors.title ? "expense-title-error" : undefined
            }
          />
          <FieldError message={errors.fieldErrors.title} />
        </div>

        <div className="grid gap-2">
          <label htmlFor="expense-category" className="form-field-label">
            <Trans>Category</Trans>
          </label>
          <select
            id="expense-category"
            name="category"
            className="form-select"
            defaultValue=""
            aria-invalid={Boolean(errors.fieldErrors.category)}
            aria-describedby={
              errors.fieldErrors.category ? "expense-category-error" : undefined
            }
          >
            <option value="" disabled hidden>
              <Trans>Select a category</Trans>
            </option>
            <option value="fuel">
              <Trans>Fuel</Trans>
            </option>
            <option value="charging">
              <Trans>Charging</Trans>
            </option>
            <option value="insurance">
              <Trans>Insurance</Trans>
            </option>
            <option value="tax-registration">
              <Trans>Tax &amp; registration</Trans>
            </option>
            <option value="parking-tolls">
              <Trans>Parking &amp; tolls</Trans>
            </option>
            <option value="cleaning">
              <Trans>Cleaning</Trans>
            </option>
            <option value="accessories">
              <Trans>Accessories</Trans>
            </option>
            <option value="other">
              <Trans>Other</Trans>
            </option>
          </select>
          <FieldError message={errors.fieldErrors.category} />
        </div>

        <div className="grid items-start gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label htmlFor="expense-date" className="form-field-label">
              <Trans>Date</Trans>
            </label>
            <input
              data-slot="input"
              id="expense-date"
              name="date"
              type="date"
              className="native-input"
              aria-invalid={Boolean(errors.fieldErrors.date)}
              aria-describedby={
                errors.fieldErrors.date ? "expense-date-error" : undefined
              }
            />
            <FieldError message={errors.fieldErrors.date} />
          </div>

          <div className="grid gap-2">
            <label htmlFor="expense-amount" className="text-sm">
              <Trans>Amount (EUR)</Trans>
            </label>
            <input
              data-slot="input"
              id="expense-amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              className="native-input"
              aria-invalid={Boolean(errors.fieldErrors.amount)}
              aria-describedby={
                errors.fieldErrors.amount ? "expense-amount-error" : undefined
              }
            />
            <FieldError message={errors.fieldErrors.amount} />
          </div>
        </div>

        <div className="grid gap-2">
          <label htmlFor="expense-notes" className="form-field-label">
            <Trans>Notes (optional)</Trans>
          </label>
          <textarea
            id="expense-notes"
            name="notes"
            rows={3}
            maxLength={2000}
            className="form-textarea"
            placeholder={t`Any extra details about this expense`}
            aria-invalid={Boolean(errors.fieldErrors.notes)}
            aria-describedby={
              errors.fieldErrors.notes ? "expense-notes-error" : undefined
            }
          />
          <FieldError message={errors.fieldErrors.notes} />
        </div>
      </fieldset>

      <p className="field-description">
        <Trans>
          Record repair and maintenance costs through Add service to keep them
          linked to the service record.
        </Trans>
      </p>

      {errors.error && (
        <p role="alert" className="text-sm text-red-400">
          {errors.error}
        </p>
      )}

      <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
        {isSaving ? (
          <button type="button" disabled className="button-base button-secondary px-5 py-2.5 disabled:cursor-not-allowed disabled:opacity-50">
            <Trans>Cancel</Trans>
          </button>
        ) : (
          <Link href={returnHref} className="button-base button-secondary px-5 py-2.5">
            <Trans>Cancel</Trans>
          </Link>
        )}
        <AddExpenseButton pending={isSaving} />
      </footer>
    </form>
  );
}
