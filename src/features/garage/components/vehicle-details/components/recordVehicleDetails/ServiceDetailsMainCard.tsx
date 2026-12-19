import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import type { VehicleServiceRecordDetails } from "@/features/garage/types/vehicle-service-record";
import { formatVehicleValue } from "@/features/garage/utils/formatVehicleValue";
import { formatDate } from "@/shared/utils/formatDate";
import { Wrench } from "lucide-react";

export default async function ServiceDetailsMainCard({
  vehicleReportById,
}: {
  vehicleReportById: VehicleServiceRecordDetails;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <section className="section-card" aria-label={t(msg`Service details`)}>
      <h2 className="maintenance-section-title">
        <span className="maintenance-section-icon">
          <Wrench className="size-4" aria-hidden="true" />
        </span>
        <Trans>Service details</Trans>
      </h2>

      <dl className="mt-4 grid gap-5 sm:grid-cols-2">
        <div>
          <dt className="detail-label">
            <Trans>Service type</Trans>
          </dt>
          <dd className="detail-value">
            {vehicleReportById.customServiceType
              ? vehicleReportById.serviceTypeLabel
              : getVehicleDetailsMessage(
                  vehicleReportById.serviceTypeLabel,
                  i18n,
                )}
          </dd>
        </div>
        <div>
          <dt className="detail-label">
            <Trans>Reason for visit</Trans>
          </dt>
          <dd className="detail-value">
            {vehicleReportById.customVisitReason
              ? vehicleReportById.visitReasonLabel
              : getVehicleDetailsMessage(
                  vehicleReportById.visitReasonLabel,
                  i18n,
                )}
          </dd>
        </div>
        <div>
          <dt className="detail-label">
            <Trans>Date</Trans>
          </dt>
          <dd className="detail-value">
            <time dateTime={vehicleReportById.serviceDate}>
              {formatDate(vehicleReportById.serviceDate, i18n.locale)}
            </time>
          </dd>
        </div>
        <div>
          <dt className="detail-label">
            <Trans>Mileage</Trans>
          </dt>
          <dd className="detail-value">
            {formatVehicleValue(
              vehicleReportById.mileageKm != null
                ? `${vehicleReportById.mileageKm.toLocaleString(i18n.locale)} km`
                : null,
              t(msg`Not provided`),
            )}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="detail-label">
            <Trans>Workshop / mechanic</Trans>
          </dt>
          <dd className="detail-value">
            {formatVehicleValue(
              vehicleReportById.provider,
              t(msg`Not provided`),
            )}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="detail-label">
            <Trans>Work performed</Trans>
          </dt>
          <dd className="detail-value">
            {formatVehicleValue(
              vehicleReportById.workPerformed,
              t(msg`Not provided`),
            )}
          </dd>
        </div>
      </dl>
    </section>
  );
}
