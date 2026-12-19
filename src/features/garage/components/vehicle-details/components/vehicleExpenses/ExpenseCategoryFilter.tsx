"use client";

import Form from "next/form";
import { Trans, useLingui } from "@lingui/react/macro";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { useSearchParams } from "next/navigation";
import {
  expenseCategoryLabels,
  expenseCategoryOptions,
} from "@/features/garage/constants/expense-category-labels";

export default function ExpenseCategoryFilter({
  vehicleId,
}: {
  vehicleId: string;
}) {
  const { i18n } = useLingui();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const selectedCategory = Object.hasOwn(expenseCategoryLabels, category)
    ? category
    : "";

  return (
    <Form
      action={`/vehicles/${vehicleId}/expenses`}
      scroll={false}
      className="flex flex-wrap items-end gap-2"
    >
      <div className="form-field">
        <label htmlFor="expense-category-filter" className="form-field-label">
          <Trans>Category</Trans>
        </label>
        <select
          key={selectedCategory}
          id="expense-category-filter"
          name="category"
          defaultValue={selectedCategory}
          className="form-select form-input h-10 w-full py-2 shadow-sm sm:w-52"
        >
          <option value="">
            <Trans>All categories</Trans>
          </option>
          {expenseCategoryOptions.map(({ value, label }) => (
            <option key={value} value={value}>
              {getVehicleDetailsMessage(label, i18n)}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="button-base button-secondary cursor-pointer px-4 py-2.5 text-sm"
      >
        <Trans>Apply</Trans>
      </button>
    </Form>
  );
}
