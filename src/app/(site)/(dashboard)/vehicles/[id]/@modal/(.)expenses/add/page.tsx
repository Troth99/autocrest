import Modal from "@/shared/components/Modal/Modal";
import { getVehicleById } from "@/features/garage/services/vehicles.service";
import { notFound } from "next/navigation";
import AddExpense from "@/features/garage/components/vehicle-details/components/add-expense/AddExpense";

export default async function AddServiceModalPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {

    const { id } = await params;
    const vehicle = await getVehicleById(id);

    if (!vehicle) {
        notFound()
    }
    return (
        <>
            <Modal
                isOpen
                title="Add car service"
                popupProps={{
                    className:
                        "modal-position h-dvh w-full max-w-4xl overflow-y-auto bg-background p-4 text-text-primary sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:rounded-2xl sm:border sm:border-line sm:p-6",
                }}
            >
                <AddExpense vehicleId={vehicle.id} />
            </Modal>
        </>
    );
}
