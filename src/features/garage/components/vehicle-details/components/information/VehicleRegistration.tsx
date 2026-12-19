import { formatDate } from "@/shared/utils/formatDate";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { FileText } from "lucide-react";
import type { Vehicle } from "@/features/garage/types/vehicle";

export default async function VehicleRegistration({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  const fields = [
    [t(msg`Registration plate`), vehicle.plate],
    [t(msg`Country`), vehicle.registrationCountryCode],
    [
      t(msg`First registration`),
      vehicle.firstRegistrationDate
        ? formatDate(vehicle.firstRegistrationDate, i18n.locale)
        : null,
    ],
    [t(msg`VIN`), vehicle.vin],
    [t(msg`Certificate number`), vehicle.registrationCertificateNumber],
    [
      t(msg`Vehicle use`),
      vehicle.vehicleUse
        ? getVehicleDetailsMessage(vehicle.vehicleUse, i18n)
        : null,
    ],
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
              {value == null || value === ""
                ? t(msg`Not provided`)
                : String(value)}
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
