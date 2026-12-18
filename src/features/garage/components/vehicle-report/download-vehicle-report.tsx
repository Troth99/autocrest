import type { I18n } from "@lingui/core";
import type { Vehicle } from "@/features/garage/types/vehicle";
import {pdf} from "@react-pdf/renderer";
import VehicleReportPdf from "@/features/garage/components/vehicle-report/VehicleReportPdf";

export async function downloadVehicleReport(vehicle: Vehicle, i18n: I18n): Promise<void> {
    // Load the PDF renderer only when the user requests a download.
    

    const blob = await pdf(
        <VehicleReportPdf vehicle={vehicle} i18n={i18n} />,
    ).toBlob();

    // Create a temporary browser URL for the generated PDF.
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    
    const filename = `${vehicle.make}-${vehicle.model}-report`
        .replace(/[^a-zA-Z0-9_-]+/g, "-");

    link.download = `${filename}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Allow the browser time to start downloading before releasing the URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
