import { msg } from "@lingui/core/macro";
import { notFound } from "next/navigation";
import { initLingui } from "@/shared/lib/i18n/server";
import Modal from "@/shared/components/Modal/Modal";
import AddExpense from "@/features/garage/components/vehicle-details/components/add-expense/AddExpense";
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
    <Modal
      isOpen
      title={t(msg`Add expense`)}
      popupProps={{
        className:
          "modal-position h-dvh w-full max-w-4xl overflow-y-auto bg-background p-4 text-text-primary sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:rounded-2xl sm:border sm:border-line sm:p-6",
      }}
    >
      <AddExpense
        vehicleId={vehicle.id}
        returnHref={`/expenses?vehicle=${vehicle.id}`}
      />
    </Modal>
  );
}
