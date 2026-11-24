import AddService from "@/features/garage/components/vehicle-details/components/add-service/AddServices";
import AddServiceModal from "@/features/garage/components/vehicle-details/components/add-service/AddServiceModal";
import { getVehicleById } from "@/features/garage/services/vehicles.service";
import { notFound } from "next/navigation";

export default async function AddServiceModalPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const vehicle = await getVehicleById(id);

    if (!vehicle) {
        notFound();
    }

    return (
        <AddServiceModal>
            <AddService key={vehicle.id} vehicleId={vehicle.id} inModal />
        </AddServiceModal>
    );
}
