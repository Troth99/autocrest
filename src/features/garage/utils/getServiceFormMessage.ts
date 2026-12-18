import type { I18n, MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { getVehicleFormMessage } from "@/features/garage/utils/getVehicleFormMessage";

const messages: Record<string, MessageDescriptor> = {
  "Enter a valid date.": msg`Enter a valid date.`,
  "Enter a price of zero or greater with up to two decimal places.": msg`Enter a price of zero or greater with up to two decimal places.`,
  "Price is too large.": msg`Price is too large.`,
  "Enter a whole number, zero or greater.": msg`Enter a whole number, zero or greater.`,
  "Mileage is too large.": msg`Mileage is too large.`,
  "Enter a whole number greater than zero.": msg`Enter a whole number greater than zero.`,
  "Quantity is too large.": msg`Quantity is too large.`,
  "Enter a quantity greater than zero with up to two decimal places.": msg`Enter a quantity greater than zero with up to two decimal places.`,
  "Select a service.": msg`Select a service.`,
  "Select a valid service.": msg`Select a valid service.`,
  "Select a valid reason.": msg`Select a valid reason.`,
  "Service date is required.": msg`Service date is required.`,
  "Mileage is required.": msg`Mileage is required.`,
  "Select a valid fluid.": msg`Select a valid fluid.`,
  "Select a valid service outcome.": msg`Select a valid service outcome.`,
  "Specify the service.": msg`Specify the service.`,
  "Specify the reason for your visit.": msg`Specify the reason for your visit.`,
  "Specify the fluid.": msg`Specify the fluid.`,
  "Could not save the service. Please try again.": msg`Could not save the service. Please try again.`,
};

export function getServiceFormMessage(message: string, i18n: I18n): string {
  const t = i18n._.bind(i18n);
  const descriptor = messages[message];
  return descriptor ? t(descriptor) : getVehicleFormMessage(message, i18n);
}
