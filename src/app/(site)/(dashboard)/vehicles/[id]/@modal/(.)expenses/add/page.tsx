import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import AddExpenseModal from "@/features/garage/components/vehicle-details/components/add-expense/AddExpenseModal";

export default async function AddServiceModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const { id } = await params;

  return <AddExpenseModal vehicleId={id} title={t(msg`Add expense`)} />;
}
