import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import { vehicleTypes } from "@/shared/constants/vehicle-types";

const labels = {
  car: msg`Car`,
  motorcycle: msg`Motorcycle`,
  atv: msg`ATV`,
  van: msg`Van`,
  truck: msg`Truck`,
  camper: msg`Camper`,
  trailer: msg`Trailer`,
  other: msg`Other`,
};

export default async function VehicleTypes() {
  const i18n = await initLingui();
  const t = i18n._.bind(i18n);
  return (
    <ul className="vehicle-types" aria-label={t(msg`Vehicle types`)}>
      {vehicleTypes.map(({ value, icon: Icon }) => (
        <li key={value} className="vehicle-types-item">
          <Icon
            className="h-7 w-9 text-accent"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold tracking-wide">
            {t(labels[value])}
          </span>
        </li>
      ))}
    </ul>
  );
}
