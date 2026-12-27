"use client";

import { useRef, useState, useTransition, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Trans, useLingui } from "@lingui/react/macro";
import { SlidersHorizontal } from "lucide-react";
import { expenseCategoryOptions } from "@/features/garage/constants/expense-category-labels";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { expenseFiltersSchema, type ExpenseFiltersValues } from "@/features/garage/validators/expense-filters.validator";
import LoadingSpinner from "@/shared/components/Loader/Loader";

type Props = {
  vehicleId: string;
  filters: ExpenseFiltersValues;
  children: ReactNode;
};

const filterKeys = ["category", "minAmount", "maxAmount", "dateFrom", "dateTo"] as const;

export default function ExpenseFilters({ vehicleId, filters, children }: Props) {

  const { t, i18n } = useLingui();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isPending, startTransition] = useTransition();

  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function navigate(form?: HTMLFormElement) {

    const values = form ? Object.fromEntries(new FormData(form)) : { category: "" };
    const result = expenseFiltersSchema.safeParse(values);
    if (!result.success) {
      setError(t`Check that each minimum is no greater than its maximum.`);
      return;
    }
    setError("");
    if (filterKeys.every((key) => result.data[key] === filters[key])) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("vehicle", vehicleId);

    for (const key of filterKeys) {
      params.delete(key);
      const value = result.data[key];
      if (value !== undefined && value !== "") params.set(key, String(value));
    }
    startTransition(() => {
      router.replace(`/expenses?${params}`, { scroll: false });
    });
  }

  return (
    <>
      <section className="section-card" aria-label={t`Expense filters`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            <Trans>Expense filters</Trans>
          </h2>
          <button
            type="button"
            className="button-base button-secondary cursor-pointer px-3 py-2 text-sm disabled:cursor-not-allowed"
            disabled={isPending}
            onClick={() => { formRef.current?.reset(); navigate(); }}
          >
            <Trans>Reset filters</Trans>
          </button>
        </div>
        <form
          noValidate
          ref={formRef}
          key={searchParams.toString()}
          aria-busy={isPending}
          onSubmit={(event) => { event.preventDefault(); navigate(event.currentTarget); }}
        >
          <fieldset disabled={isPending} className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <legend className="sr-only"><Trans>Expense filters</Trans></legend>
            <div className="form-field min-w-0">
              <label htmlFor="expenses-filter-category" className="form-field-label"><Trans>Category</Trans></label>
              <select
                id="expenses-filter-category"
                name="category"
                defaultValue={filters.category}
                className="form-select expense-filter-input"
              >
                <option value=""><Trans>All categories</Trans></option>
                {expenseCategoryOptions.map(({ value, label }) => <option key={value} value={value}>{getVehicleDetailsMessage(label, i18n)}</option>)}
              </select>
            </div>
            <div className="form-field min-w-0">
              <label htmlFor="expenses-min-amount" className="form-field-label"><Trans>Minimum price (€)</Trans></label>
              <input
                id="expenses-min-amount"
                name="minAmount"
                type="number"
                min="0"
                step="0.01"
                defaultValue={filters.minAmount ?? ""}
                className="expense-filter-input"
              />
            </div>
            <div className="form-field min-w-0">
              <label htmlFor="expenses-max-amount" className="form-field-label"><Trans>Maximum price (€)</Trans></label>
              <input
                id="expenses-max-amount"
                name="maxAmount"
                type="number"
                min="0"
                step="0.01"
                defaultValue={filters.maxAmount ?? ""}
                className="expense-filter-input"
              />
            </div>
            <div className="form-field min-w-0">
              <label htmlFor="expenses-date-from" className="form-field-label"><Trans>From date</Trans></label>
              <input
                id="expenses-date-from"
                name="dateFrom"
                type="date"
                defaultValue={filters.dateFrom ?? ""}
                className="expense-filter-input"
              />
            </div>
            <div className="form-field min-w-0">
              <label htmlFor="expenses-date-to" className="form-field-label"><Trans>To date</Trans></label>
              <input
                id="expenses-date-to"
                name="dateTo"
                type="date"
                defaultValue={filters.dateTo ?? ""}
                className="expense-filter-input"
              />
            </div>
          </fieldset>
          {error && <p role="alert" className="mt-3 text-sm text-red-400">{error}</p>}
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={isPending}
              aria-busy={isPending}
              className="button-base button-primary cursor-pointer px-4 py-2.5 text-sm disabled:cursor-not-allowed"
            >
              <Trans>Apply filters</Trans>
            </button>
          </div>
        </form>
      </section>
      {isPending ? <LoadingSpinner message={t`Loading expenses...`} /> : children}
    </>
  );
}
