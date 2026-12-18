import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { VehicleServiceRecordDetails } from "@/features/garage/types/vehicle-service-record";
import { formatDate } from "@/shared/utils/formatDate";
import { CalendarClock } from "lucide-react";


export default async function ServiceReminder(
    { vehicleReportById }:
        {
            vehicleReportById: VehicleServiceRecordDetails

        }) {

    const i18n = await initLingui();
  const t = i18n._.bind(i18n);
    return (
        <section className="section-card border-info-border bg-info-soft">
            <h2 className="maintenance-section-title"><span className="maintenance-section-icon">
                <CalendarClock className="size-4" aria-hidden="true" /></span><Trans>Next service reminder</Trans></h2>

            <dl className="mt-4 grid gap-5 sm:grid-cols-2">
                <div>
                    <dt className="detail-label"><Trans>Due date</Trans></dt>
                    <dd className="detail-value">
                        {vehicleReportById.nextServiceDate ? (
                            <time dateTime={vehicleReportById.nextServiceDate}>
                                {formatDate(vehicleReportById.nextServiceDate, i18n.locale)}
                            </time>
                        ) : (
                            t(msg`Not provided`)
                        )}
                    </dd>
                </div>
                <div>
                    <dt className="detail-label"><Trans>Due at mileage</Trans></dt>
                    <dd className="detail-value">
                        {vehicleReportById.nextServiceMileageKm != null
                            ? `${vehicleReportById.nextServiceMileageKm.toLocaleString(i18n.locale)} km`
                            : t(msg`Not provided`)}
                    </dd>
                </div>
            </dl>
        </section>
    )
}