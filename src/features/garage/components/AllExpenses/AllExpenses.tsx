import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { Plus } from "lucide-react";
import Link from "next/link";
import type { VehicleExpense } from "@/features/garage/types/vehicle-expense";
import ExpenseFilters from "@/features/garage/components/AllExpenses/ExpenseFilters";
import type { ExpenseFiltersValues } from "@/features/garage/validators/expense-filters.validator";
import ExpenseTable from "@/features/garage/components/vehicle-details/components/vehicleExpenses/ExpenseTable";
import type { Vehicle } from "@/features/garage/types/vehicle";
import ExpenseVehicleSelect from "@/features/garage/components/AllExpenses/ExpenseVehicleSelect";
import { getExpenseFilterParams } from "@/features/garage/utils/expense-filter-params";

type Props = {
  vehicles: Vehicle[];
  selectedVehicleId?: string;
  expenses: VehicleExpense[];
  filters: ExpenseFiltersValues;
  summary: {
    totalAmount: number;
    expenseCount: number;
  };
};

export default async function AllExpenses({
  vehicles: savedVehicles,
  selectedVehicleId,
  expenses: vehicleExpenses,
  filters,
  summary,
}: Props) {

  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const hasFilters = Object.values(filters).some((value) => value !== undefined && value !== "");

  const vehicles = savedVehicles.map((vehicle) => ({
    id: vehicle.id,
    name: `${vehicle.make} ${vehicle.model}`,
    plate: vehicle.plate ?? "",
  }));

  const currency = new Intl.NumberFormat(i18n.locale, { style: "currency", currency: "EUR" });

  const selectedVehicle =
    vehicles.find((vehicle) => vehicle.id === selectedVehicleId) ?? vehicles[0];

  const addExpenseParams = getExpenseFilterParams(filters);
  addExpenseParams.set("from", "expenses");

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title"><Trans>All expenses</Trans></h1>
          <p className="mt-2 text-sm text-text-secondary"><Trans>Track and review your vehicle spending.</Trans></p>
        </div>
      </header>
      {!selectedVehicle ? (
        <div className="section-card text-sm text-muted"><Trans>No vehicles to show yet.</Trans></div>
      ) : (
        <ExpenseVehicleSelect
          vehicles={vehicles}
          selectedVehicleId={selectedVehicle.id}
        >
          <dl className="section-card grid grid-cols-2 divide-x divide-line">
            <div>
              <dt className="text-sm text-text-secondary"><Trans>Total for this vehicle</Trans></dt>
              <dd className="mt-1 expense-summary-value">{currency.format(summary.totalAmount)}</dd>
            </div>
            <div className="pl-5 sm:pl-10">
              <dt className="text-sm text-text-secondary"><Trans>All recorded expenses</Trans></dt>
              <dd className="mt-1 expense-summary-value">{summary.expenseCount.toLocaleString(i18n.locale)}</dd>
            </div>
          </dl>

          <ExpenseFilters vehicleId={selectedVehicle.id} filters={filters}>
            <section className="section-card min-w-0" aria-label={t(msg`Transactions`)}>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                <div>
                  <h2 className="text-base font-semibold"><Trans>Transactions</Trans></h2>
                  <p className="field-description">
                    <Trans>
                      Matching expenses: {vehicleExpenses.length.toLocaleString(i18n.locale)}
                    </Trans>
                  </p>
                </div>
                <div className="flex w-full flex-wrap items-end gap-3 sm:w-auto">
                  <Link href={`/vehicles/${selectedVehicle.id}/expenses/add?${addExpenseParams}`} className="button-base h-10 w-auto shrink-0 gap-2 rounded-lg border border-info-border bg-info-soft px-4 text-sm font-semibold text-info-strong">
                    <Plus className="size-4" aria-hidden="true" />
                    <Trans>Add expense</Trans>
                  </Link>
                </div>
              </div>
              <ExpenseTable
                expenses={vehicleExpenses}
                variant="flat"
                showActions
                caption={t(msg`Expenses for ${selectedVehicle.name}`)}
                emptyMessage={hasFilters
                  ? t(msg`No expenses match these filters.`)
                  : t(msg`No expenses recorded yet.`)}
              />
            </section>
          </ExpenseFilters>
        </ExpenseVehicleSelect>
      )}
    </div>
  );
}
