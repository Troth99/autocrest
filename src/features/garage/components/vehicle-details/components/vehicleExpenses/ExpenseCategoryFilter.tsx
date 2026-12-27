"use client";

import { Trans, useLingui } from "@lingui/react/macro";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { LoaderCircle } from "lucide-react";
import {
  expenseCategoryLabels,
  expenseCategoryOptions,
} from "@/features/garage/constants/expense-category-labels";

export default function ExpenseCategoryFilter({
  vehicleId,
  action,
}: {
  vehicleId: string;
  action?: string;
}) {
  const { i18n } = useLingui();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const category = searchParams.get("category") ?? "";
  const selectedCategory = Object.hasOwn(expenseCategoryLabels, category)
    ? category
    : "";

  function changeCategory(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value) params.set("category", value);

    else params.delete("category");

    if (action) params.set("vehicle", vehicleId);

    const query = params.toString();
    const pathname = action ?? `/vehicles/${vehicleId}/expenses`;
    startTransition(() => {
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  }

  return (
    <div className="flex flex-wrap items-end gap-2">
      <div className="form-field">
        <label htmlFor="expense-category-filter" className="form-field-label">
          <Trans>Category</Trans>
        </label>
        <select
          id="expense-category-filter"
          name="category"
          disabled={isPending}
          value={selectedCategory}
          onChange={(event) => changeCategory(event.target.value)}
          aria-busy={isPending}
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
        type="button"
        disabled={isPending || !selectedCategory}
        onClick={() => changeCategory("")}
        className="button-base button-secondary cursor-pointer px-4 py-2.5 text-sm"
      >
        <Trans>Reset category</Trans>
      </button>
      {isPending && (
        <span role="status" className="flex items-center gap-2">
          <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
          <Trans>Loading expenses...</Trans>
        </span>
      )}
    </div>
  );
}
