import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { VehicleServiceRecordDetails } from "@/features/garage/types/vehicle-service-record";
import { Receipt } from "lucide-react";

export default async function VehicleCost({
  vehicleReportById,
}: {
  vehicleReportById: VehicleServiceRecordDetails;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const currencyFormatter = new Intl.NumberFormat(i18n.locale, {
    style: "currency",
    currency: "EUR",
  });

  function totalCost() {
    const partsCost = vehicleReportById.partsCost || 0;
    const laborCost = vehicleReportById.laborCost || 0;
    return partsCost + laborCost;
  }

  return (
    <section className="section-card">
      <h2 className="maintenance-section-title">
        <span className="maintenance-section-icon">
          <Receipt className="size-4" aria-hidden="true" />
        </span>
        <Trans>Cost</Trans>
      </h2>

      <dl className="mt-4 grid gap-5 sm:grid-cols-2">
        <div>
          <dt className="detail-label">
            <Trans>Parts</Trans>
          </dt>
          <dd className="detail-value">
            {vehicleReportById.partsCost != null
              ? currencyFormatter.format(vehicleReportById.partsCost)
              : t(msg`Not provided`)}
          </dd>
        </div>
        <div>
          <dt className="detail-label">
            <Trans>Labor</Trans>
          </dt>
          <dd className="detail-value">
            {vehicleReportById.laborCost != null
              ? currencyFormatter.format(vehicleReportById.laborCost)
              : t(msg`Not provided`)}
          </dd>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <span className="text-sm text-muted">
          <Trans>Total cost</Trans>
        </span>
        <span className="text-3xl font-semibold tracking-tight text-info-strong">
          {currencyFormatter.format(totalCost())}
        </span>
      </div>
    </section>
  );
}
