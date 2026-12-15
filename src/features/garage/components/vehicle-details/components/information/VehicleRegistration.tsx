import { formatDate } from "@/shared/utils/formatDate";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Trans } from "@lingui/react/macro";
import { t } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { FileText } from "lucide-react";
import type { Vehicle } from "@/features/garage/types/vehicle";

export default async function VehicleRegistration({ vehicle }: { vehicle: Vehicle }) {
  const i18n = await initLingui();
  const fields = [
    [t(i18n)`Registration plate`, vehicle.plate],
    [t(i18n)`Country`, vehicle.registrationCountryCode],
    [t(i18n)`First registration`, vehicle.firstRegistrationDate ? formatDate(vehicle.firstRegistrationDate, i18n.locale) : null],
    [t(i18n)`VIN`, vehicle.vin],
    [t(i18n)`Certificate number`, vehicle.registrationCertificateNumber],
    [t(i18n)`Vehicle use`, vehicle.vehicleUse ? getVehicleDetailsMessage(vehicle.vehicleUse, i18n) : null],
  ] as const;
  return (
    <section className="section-card">
      <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold tracking-tight">
        <FileText className="size-5 text-info" aria-hidden="true" />{" "}
        <Trans>Registration &amp; documents</Trans>
      </h2>
      <dl className="divide-y divide-line">
        {fields.map(([label, value]) => (
          <div key={label} className="grid grid-cols-2 gap-4 py-2.5 text-sm">
            <dt className="text-muted">{label}</dt>
            <dd className="wrap-break-word font-medium">
              {value == null || value === "" ? t(i18n)`Not provided` : String(value)}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 border-t border-line pt-4 field-description">
        <Trans>Document uploads and insurance records are coming soon.</Trans>
      </p>
    </section>
  );
}
