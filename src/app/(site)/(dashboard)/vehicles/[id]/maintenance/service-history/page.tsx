import ViewAllServicesHistory from "@/features/garage/components/vehicle-details/components/vehicleHistory/ViewAllServicesHistory";

import notFound from "../../not-found";
import { getVehicleReports } from "@/features/garage/services/vehicle-record.service";


export default async function VehicleServiceHistory({ params, }: { params: Promise<{ id: string }> }) {

    const { id } = await params;
    const vehicleReports = await getVehicleReports(id)

 if (!vehicleReports) {
    notFound();
  }
    return (
        <ViewAllServicesHistory vehicleId={id} vehicleReports={vehicleReports} />
    )
}
