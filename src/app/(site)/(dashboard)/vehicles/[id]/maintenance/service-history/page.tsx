import ViewAllServicesHistory from "@/features/garage/components/vehicle-details/components/vehicleHistory/ViewAllServicesHistory";

import notFound from "../../not-found";
import { getVehicleReports } from "@/features/garage/services/vehicle-record.service";
import ScrollReset from "@/shared/components/ScrollReset/ScrollReset";


export default async function VehicleServiceHistory({ params, }: { params: Promise<{ id: string }> }) {

    const { id } = await params;
    const vehicleReports = await getVehicleReports(id)

 if (!vehicleReports) {
    notFound();
  }
    return (
        <>
            <ScrollReset />
            <ViewAllServicesHistory vehicleId={id} vehicleReports={vehicleReports} />
        </>
    )
}
