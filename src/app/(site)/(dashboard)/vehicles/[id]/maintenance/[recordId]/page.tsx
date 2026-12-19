import RecordVehicleDetails from "@/features/garage/components/vehicle-details/components/recordVehicleDetails/RecordVehicleDetails";
import { getVehicleReportById } from "@/features/garage/actions/vehicle-record.actions";
import { notFound } from "next/navigation";


export default async function MaintenanceRecordPage({ params }: { params: Promise<{ id: string, recordId: string }> }) {

    const { id, recordId } = await params;

    const vehicleReportById = await getVehicleReportById( id, recordId);

    if (!vehicleReportById) {
        notFound();
    }


    return (
        <RecordVehicleDetails vehicleReportById={vehicleReportById}/>
    )

}
