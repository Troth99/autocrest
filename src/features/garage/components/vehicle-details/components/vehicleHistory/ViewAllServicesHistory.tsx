import { VehicleServiceRecord } from "@/features/garage/types/vehicle-service-record";
import Link from "next/link";
import { ArrowLeft, Plus, Wrench } from "lucide-react";
import VehicleActivity from "@/features/garage/components/vehicle-details/components/vehicleHistory/VehicleActivity";


export default function ViewAllServicesHistory({ vehicleId, vehicleReports }: { vehicleId: string; vehicleReports: VehicleServiceRecord[] }) {

    return (
        <main className="page-shell min-h-[calc(100svh-4rem)] min-w-0 space-y-8 pb-20 sm:pb-24">
            <Link
                href={`/vehicles/${vehicleId}`}
                className="button-base button-ghost gap-2 px-3 py-2 text-sm"
            >
                <ArrowLeft className="size-4" aria-hidden="true" /> Back to vehicle
            </Link>

            <header className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-3 text-xs font-semibold tracking-widest text-accent uppercase">Vehicle maintenance</p>
                    <h1 className="page-title">Service history</h1>
                    <p className="section-description mt-2">
                        Every visit. Every repair. All in one place.
                    </p>
                </div>

                <Link
                    href={`/vehicles/${vehicleId}/maintenance/add-record`}
                    className="button-base button-primary w-full shrink-0 gap-2 px-4 py-3 text-sm sm:w-auto"
                >
                    <Plus className="size-4" aria-hidden="true" />
                    Add service record
                </Link>
            </header>

            <section
                aria-labelledby="service-records-heading"
                className="section-card"
            >
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-line pb-5">
                    <h2 id="service-records-heading" className="flex items-center gap-3 text-base font-semibold">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                            <Wrench className="size-5" aria-hidden="true" />
                        </span>
                        Maintenance log
                    </h2>
                    <span className="rounded-full bg-info-soft px-3 py-1.5 text-xs font-medium text-text-secondary">
                        {vehicleReports.length} {vehicleReports.length === 1 ? "record" : "records"}
                    </span>
                </div>

                <VehicleActivity vehicleServices={vehicleReports} />
            </section>
        </main>
    );

}
