import { msg } from "@lingui/core/macro";
import { notFound } from "next/navigation";
import { initLingui } from "@/shared/lib/i18n/server";
import AddExpenseModal from "@/features/garage/components/vehicle-details/components/add-expense/AddExpenseModal";
import { getVehicleById } from "@/features/garage/actions/vehicles.actions";

export default async function AddExpenseModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);
  if (!vehicle) notFound();

  const i18n = await initLingui();
  const t = i18n._.bind(i18n);

  return (
    <AddExpenseModal
      vehicleId={vehicle.id}
      returnHref={`/expenses?vehicle=${vehicle.id}`}
      title={t(msg`Add expense`)}
    />
  );
}
