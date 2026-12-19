import { FieldError } from "@/shared/components/FieldError/FieldError";
import { useLingui } from "@lingui/react/macro";
import { getVehicleFormMessage } from "@/features/garage/utils/getVehicleFormMessage";

export default function VehicleFieldError({
  field,
  message,
}: {
  field: string;
  message?: string;
}) {
  const { i18n } = useLingui();
  if (!message) return null;

  return (
    <div id={`${field}-error`} role="alert">
      <FieldError message={getVehicleFormMessage(message, i18n)} />
    </div>
  );
}
