import { styles } from "@/features/garage/components/vehicle-report/styles/vehicle-report.styles";
import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { getVehicleDetailsMessage } from "@/features/garage/utils/getVehicleDetailsMessage";
import { Document, Font, Page, Text, View } from "@react-pdf/renderer";
import type { Vehicle } from "@/features/garage/types/vehicle";

// Bundle the fonts locally so Cyrillic plates and notes render without external requests.
Font.register({
  family: "Noto Sans",
  fonts: [
    { src: "/fonts/noto-sans/NotoSans-Regular.ttf", fontWeight: 400 },
    { src: "/fonts/noto-sans/NotoSans-Bold.ttf", fontWeight: 700 },
  ],
});

export default function VehicleReportPdf({
  vehicle,
  i18n,
}: {
  vehicle: Vehicle;
  i18n: I18n;
}) {
  const t = i18n._.bind(i18n);
  const dateFormat = new Intl.DateTimeFormat(i18n.locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
  });
  const formatDate = (value: string | null) =>
    value
      ? dateFormat.format(new Date(`${value.slice(0, 10)}T00:00:00Z`))
      : t(msg`Not provided`);

  const vehicleTypeLabels = {
    car: msg`Car`,
    motorcycle: msg`Motorcycle`,
    atv: msg`ATV`,
    van: msg`Van`,
    truck: msg`Truck`,
    camper: msg`Camper`,
    trailer: msg`Trailer`,
    other: msg`Other`,
  };
  return (
    // Document defines the PDF file; its title is stored in the PDF metadata.
    <Document
      title={`${vehicle.make} ${vehicle.model} - ${t(msg`Vehicle report`)}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.brand}>AutoCrest · {t(msg`Vehicle report`)}</Text>
          <Text style={styles.title}>
            {vehicle.make} {vehicle.model}
          </Text>
          {vehicle.nickname && (
            <Text style={styles.nickname}>{vehicle.nickname}</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.heading} minPresenceAhead={48}>
            {t(msg`Vehicle identity`)}
          </Text>
          <View style={styles.grid}>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Registration plate`)}</Text>
              <Text>{vehicle.plate ?? t(msg`Not provided`)}</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`VIN`)}</Text>
              <Text>{vehicle.vin ?? t(msg`Not provided`)}</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Manufacture year`)}</Text>
              <Text>
                {String(vehicle.manufactureYear ?? t(msg`Not provided`))}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Vehicle type`)}</Text>
              <Text>{t(vehicleTypeLabels[vehicle.vehicleType])}</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Trim`)}</Text>
              <Text>{vehicle.trim ?? t(msg`Not provided`)}</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Colour`)}</Text>
              <Text>{vehicle.colour ?? t(msg`Not provided`)}</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Seats`)}</Text>
              <Text>{String(vehicle.seats ?? t(msg`Not provided`))}</Text>
            </View>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.heading} minPresenceAhead={48}>
            {t(msg`Technical specifications`)}
          </Text>
          <View style={styles.grid}>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Fuel type`)}</Text>
              <Text>
                {(vehicle.fuelType
                  ? getVehicleDetailsMessage(vehicle.fuelType, i18n)
                  : null) ?? t(msg`Not provided`)}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Transmission`)}</Text>
              <Text>
                {(vehicle.transmission
                  ? getVehicleDetailsMessage(vehicle.transmission, i18n)
                  : null) ?? t(msg`Not provided`)}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Drivetrain`)}</Text>
              <Text>
                {vehicle.drivetrain?.toUpperCase() ?? t(msg`Not provided`)}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Engine capacity`)}</Text>
              <Text>
                {vehicle.engineCc != null
                  ? `${vehicle.engineCc.toLocaleString(i18n.locale)} ${t(msg`cc`)}`
                  : t(msg`Not provided`)}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Power`)}</Text>
              <Text>
                {vehicle.powerHp != null
                  ? `${vehicle.powerHp.toLocaleString(i18n.locale)} ${t(msg`hp`)}`
                  : t(msg`Not provided`)}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Emissions standard`)}</Text>
              <Text>
                {vehicle.euroStandard?.replaceAll("_", " ").toUpperCase() ??
                  t(msg`Not provided`)}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.heading} minPresenceAhead={48}>
            {t(msg`Registration and purchase`)}
          </Text>
          <View style={styles.grid}>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`First registration`)}</Text>
              <Text>{formatDate(vehicle.firstRegistrationDate)}</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Registration country`)}</Text>
              <Text>
                {vehicle.registrationCountryCode
                  ? new Intl.DisplayNames([i18n.locale], { type: "region" }).of(
                      vehicle.registrationCountryCode,
                    )
                  : t(msg`Not provided`)}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>
                {t(msg`Registration certificate number`)}
              </Text>
              <Text>
                {vehicle.registrationCertificateNumber ?? t(msg`Not provided`)}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Purchase date`)}</Text>
              <Text>{formatDate(vehicle.purchaseDate)}</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Purchase price`)}</Text>
              <Text>
                {vehicle.purchasePrice != null
                  ? `${vehicle.purchasePrice.toLocaleString(i18n.locale)} ${vehicle.purchaseCurrencyCode ?? ""}`.trim()
                  : t(msg`Not provided`)}
              </Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Vehicle use`)}</Text>
              <Text>
                {(vehicle.vehicleUse
                  ? getVehicleDetailsMessage(vehicle.vehicleUse, i18n)
                  : null) ?? t(msg`Not provided`)}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.heading} minPresenceAhead={48}>
            {t(msg`Mileage`)}
          </Text>
          <View style={styles.grid}>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>
                {t(msg`Current odometer reading`)}
              </Text>
              <Text>{`${vehicle.mileageKm.toLocaleString(i18n.locale)} ${t(msg`km`)}`}</Text>
            </View>
            <View style={styles.row} wrap={false}>
              <Text style={styles.label}>{t(msg`Mileage recorded on`)}</Text>
              <Text>{formatDate(vehicle.mileageRecordedAt)}</Text>
            </View>
          </View>
        </View>
        {vehicle.description && (
          <View style={styles.notes}>
            <Text style={styles.heading} minPresenceAhead={24}>
              {t(msg`Notes`)}
            </Text>
            <Text>{vehicle.description}</Text>
          </View>
        )}
        <Text style={styles.footer}>
          {t(
            msg`This report contains information recorded in AutoCrest by the vehicle owner.`,
          )}
        </Text>
      </Page>
    </Document>
  );
}
