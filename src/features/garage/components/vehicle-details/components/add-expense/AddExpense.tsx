"use client"
import Link from "next/link";
import AddExpenseButton from "./components/AddExpenseButton";
import { useState } from "react";
import type { AddExpenseFormState } from "@/features/garage/types/add-expense.form";
import { FieldError } from "@/shared/components/FieldError/FieldError";
import { useRouter } from "next/navigation";
import { addVehicleExpense } from "@/features/garage/services/vehicle-expensses.service";

type Props = {
  vehicleId: string;
};

export default function AddExpense({ vehicleId }: Props) {
  const [errors, setErrors] = useState<AddExpenseFormState>({ error: null, fieldErrors: {} });
  const router = useRouter();

  async function addExpenseHandler(formData: FormData): Promise<void> {

    try {

      const result = await addVehicleExpense(vehicleId, formData);


      if (result.error || Object.keys(result.fieldErrors).length > 0) {
        setErrors(result);
        return;
      }
      router.replace(`/vehicles/${vehicleId}`);
      router.refresh();

    } catch {
      setErrors({
        error: "Could not save the expense. Please try again.",
        fieldErrors: {},
      });
    }
  }
  return (
    <form className="vehicle-form grid min-w-0 gap-5" action={addExpenseHandler}>
      <p className="section-description">
        Record fuel, insurance, parking and other costs for this vehicle.
      </p>

      <fieldset className="grid min-w-0 gap-4">
        <legend className="sr-only">Expense details</legend>

        <div className="grid gap-2">
          <label htmlFor="expense-title" className="form-field-label">Expense name</label>
          <input
            data-slot="input"
            id="expense-title"
            name="title"
            className="native-input"
            placeholder="e.g. Annual insurance"
            maxLength={120}
            aria-invalid={Boolean(errors.fieldErrors.title)}
            aria-describedby={errors.fieldErrors.title ? "expense-title-error" : undefined}
          />
          <FieldError message={errors.fieldErrors.title} />
        </div>

        <div className="grid gap-2">
          <label htmlFor="expense-category" className="form-field-label">Category</label>
          <select
            id="expense-category"
            name="category"
            className="form-select"
            defaultValue=""
            aria-invalid={Boolean(errors.fieldErrors.category)}
            aria-describedby={errors.fieldErrors.category ? "expense-category-error" : undefined}
          >
            <option value="" disabled hidden>
              Select a category
            </option>
            <option value="fuel">Fuel</option>
            <option value="charging">Charging</option>
            <option value="insurance">Insurance</option>
            <option value="tax-registration">Tax &amp; registration</option>
            <option value="parking-tolls">Parking &amp; tolls</option>
            <option value="cleaning">Cleaning</option>
            <option value="accessories">Accessories</option>
            <option value="other">Other</option>
          </select>
          <FieldError message={errors.fieldErrors.category} />
        </div>

        <div className="grid items-start gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label htmlFor="expense-date" className="form-field-label">Date</label>
            <input
              data-slot="input"
              id="expense-date"
              name="date"
              type="date"
              className="native-input"
              aria-invalid={Boolean(errors.fieldErrors.date)}
              aria-describedby={errors.fieldErrors.date ? "expense-date-error" : undefined}
            />
            <FieldError message={errors.fieldErrors.date} />
          </div>

          <div className="grid gap-2">
            <label htmlFor="expense-amount" className="text-sm">Amount (EUR)</label>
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
              aria-describedby={errors.fieldErrors.amount ? "expense-amount-error" : undefined}
            />
            <FieldError message={errors.fieldErrors.amount} />
          </div>
        </div>

        <div className="grid gap-2">
          <label htmlFor="expense-notes" className="form-field-label">Notes (optional)</label>
          <textarea
            id="expense-notes"
            name="notes"
            rows={3}
            maxLength={2000}
            className="form-textarea"
            placeholder="Any extra details about this expense"
            aria-invalid={Boolean(errors.fieldErrors.notes)}
            aria-describedby={errors.fieldErrors.notes ? "expense-notes-error" : undefined}
          />
          <FieldError message={errors.fieldErrors.notes} />
        </div>
      </fieldset>

      <p className="field-description">
        Record repair and maintenance costs through Add service to keep them linked
        to the service record.
      </p>

      {errors.error && (
        <p role="alert" className="text-sm text-red-400">{errors.error}</p>
      )}

      <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
        <Link
          href={`/vehicles/${vehicleId}`}
          className="button-base button-secondary px-5 py-2.5"
        >
          Cancel
        </Link>
        <AddExpenseButton />
      </footer>
    </form>
  );
}
