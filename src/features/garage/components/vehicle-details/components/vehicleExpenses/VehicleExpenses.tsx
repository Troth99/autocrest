import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { getAllVehicleExpenses } from "@/features/garage/services/vehicle-expensses.service";
import ExpenseTable from "./ExpenseTable";

const currencyFormatter = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });

export default async function VehicleExpenses({ vehicleId }: { vehicleId: string }) {

  const expenses = await getAllVehicleExpenses(vehicleId);
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  return (
    <section aria-labelledby="vehicle-expenses-heading" className="section-card min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="vehicle-expenses-heading" className="text-lg font-semibold">Expenses</h2>
        <Link href={`/vehicles/${vehicleId}/expenses/add`} prefetch={true} className="vehicle-detail-action">
          <Plus className="size-4" aria-hidden="true" /> Add expense
        </Link>
      </div>
      <div className="mt-5">
        <p className="text-sm text-text-secondary">Total expenses</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight">{currencyFormatter.format(total)}</p>
      </div>
      <ExpenseTable expenses={expenses.slice(0, 3)} compact />
      <Link
        href={`/vehicles/${vehicleId}/expenses`}
        scroll={false}
        className="button-base button-secondary mt-5 w-full gap-2 border-border-input bg-panel px-4 py-3 text-sm shadow-sm dark:border-line sm:w-auto"
      >
        View all expenses <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
