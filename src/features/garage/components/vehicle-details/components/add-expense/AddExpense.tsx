import Link from "next/link";

type Props = {
  vehicleId: string;
};

export default function AddExpense({ vehicleId }: Props) {
  return (
    <form className="vehicle-form grid min-w-0 gap-5">
      <p className="section-description">
        Record fuel, insurance, parking and other costs for this vehicle.
      </p>

      <fieldset className="grid min-w-0 gap-4">
        <legend className="sr-only">Expense details</legend>

        <div className="form-field">
          <label htmlFor="expense-title">Expense name</label>
          <input
            data-slot="input"
            id="expense-title"
            name="title"
            className="native-input"
            placeholder="e.g. Annual insurance"
            maxLength={120}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="expense-category">Category</label>
          <select
            id="expense-category"
            name="category"
            className="form-select"
            defaultValue=""
            required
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
        </div>

        <div className="grid items-start gap-4 sm:grid-cols-2">
          <div className="form-field">
            <label htmlFor="expense-date">Date</label>
            <input
              data-slot="input"
              id="expense-date"
              name="date"
              type="date"
              className="native-input"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="expense-amount">Amount (EUR)</label>
            <input
              data-slot="input"
              id="expense-amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              className="native-input"
              required
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="expense-notes">Notes (optional)</label>
          <textarea
            id="expense-notes"
            name="notes"
            rows={3}
            maxLength={2000}
            className="form-textarea"
            placeholder="Any extra details about this expense"
          />
        </div>
      </fieldset>

      <p className="field-description">
        Record repair and maintenance costs through Add service to keep them linked
        to the service record.
      </p>

      <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
        <Link
          href={`/vehicles/${vehicleId}`}
          className="button-base button-secondary px-5 py-2.5"
        >
          Cancel
        </Link>
        <button
          type="button"
          disabled
          className="button-base button-primary px-5 py-2.5 disabled:cursor-not-allowed disabled:opacity-50"
          aria-describedby="expense-save-status"
        >
          Save expense
        </button>
        <p
          id="expense-save-status"
          className="field-description w-full text-right"
        >
          Saving expenses is coming soon.
        </p>
      </footer>
    </form>
  );
}
