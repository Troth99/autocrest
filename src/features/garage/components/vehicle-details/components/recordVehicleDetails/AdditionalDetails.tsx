import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import type { VehicleServiceRecordDetails } from "@/features/garage/types/vehicle-service-record";
import { formatVehicleValue } from "@/features/garage/utils/formatVehicleValue";
import { ClipboardList, Droplets, Package } from "lucide-react";

export default async function AdditionalDetails({
  vehicleReportById,
}: {
  vehicleReportById: VehicleServiceRecordDetails;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="min-w-0 border-t border-line pt-5">
          <h2 className="maintenance-section-title">
            <span className="maintenance-section-icon">
              <ClipboardList className="size-4" aria-hidden="true" />
            </span>
            <Trans>Additional details</Trans>
          </h2>

          <dl className="mt-4 space-y-5">
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Symptoms before service</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.symptoms,
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Service outcome</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {getVehicleDetailsMessage(
                  vehicleReportById.serviceOutcomeLabel,
                  i18n,
                )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Invoice number</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.invoiceNumber,
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Recommended work</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.recommendedWork,
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Notes</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.notes,
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
          </dl>
        </section>

        <section className="min-w-0 border-t border-line pt-5">
          <h2 className="maintenance-section-title">
            <span className="maintenance-section-icon">
              <Package className="size-4" aria-hidden="true" />
            </span>
            <Trans>Replaced part</Trans>
          </h2>

          <dl className="mt-4 grid gap-5 sm:grid-cols-2">
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Part name</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.partName,
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Brand</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.partBrand,
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Part number</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.partNumber,
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Quantity</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.partQuantity?.toLocaleString(i18n.locale),
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
          </dl>
        </section>

        <section className="min-w-0 border-t border-line pt-5">
          <h2 className="maintenance-section-title">
            <span className="maintenance-section-icon">
              <Droplets className="size-4" aria-hidden="true" />
            </span>
            <Trans>Fluids used</Trans>
          </h2>

          <dl className="mt-4 grid gap-5 sm:grid-cols-2">
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Fluid type</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {vehicleReportById.fluidType === "other" &&
                vehicleReportById.customFluidType
                  ? vehicleReportById.fluidTypeLabel
                  : getVehicleDetailsMessage(
                      vehicleReportById.fluidTypeLabel,
                      i18n,
                    )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Brand / specification</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {formatVehicleValue(
                  vehicleReportById.fluidSpecification,
                  t(msg`Not provided`),
                )}
              </dd>
            </div>
            <div className="maintenance-detail-field">
              <dt className="maintenance-detail-label">
                <Trans>Quantity</Trans>
              </dt>
              <dd className="maintenance-detail-value">
                {vehicleReportById.fluidQuantity != null
                  ? `${vehicleReportById.fluidQuantity.toLocaleString(i18n.locale)} L`
                  : t(msg`Not provided`)}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </>
  );
}
