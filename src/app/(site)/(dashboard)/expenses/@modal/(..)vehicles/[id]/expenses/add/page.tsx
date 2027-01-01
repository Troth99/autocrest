import { msg } from "@lingui/core/macro";
import { notFound } from "next/navigation";
import { initLingui } from "@/shared/lib/i18n/server";
import AddExpenseModal from "@/features/garage/components/vehicle-details/components/add-expense/AddExpenseModal";
import { getVehicleById } from "@/features/garage/actions/vehicles.actions";
import { getExpenseReturnHref } from "@/features/garage/utils/expense-filter-params";

export default async function AddExpenseModalPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);
  if (!vehicle) notFound();

  const i18n = await initLingui();
  const t = i18n._.bind(i18n);

  return (
    <AddExpenseModal
      vehicleId={vehicle.id}
      returnHref={getExpenseReturnHref(vehicle.id, {
        ...(await searchParams),
        from: "expenses",
      })}
      title={t(msg`Add expense`)}
    />
  );
}
