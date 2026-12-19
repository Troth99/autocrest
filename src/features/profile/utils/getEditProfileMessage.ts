import type { I18n, MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";
import { getSharedFormMessage } from "@/shared/utils/getSharedFormMessage";

const messages: Record<string, MessageDescriptor> = {
  "You can only update your own profile.": msg`You can only update your own profile.`,
  "Invalid profile details.": msg`Invalid profile details.`,
  "Your profile could not be updated. Refresh the page and try again.": msg`Your profile could not be updated. Refresh the page and try again.`,
  "Unable to save your profile.": msg`Unable to save your profile.`,
  "You can only upload your own avatar.": msg`You can only upload your own avatar.`,
  "Choose a JPEG, PNG, or WebP image under 2 MB.": msg`Choose a JPEG, PNG, or WebP image under 2 MB.`,
  "Please enter a valid phone number.": msg`Please enter a valid phone number.`,
  "Enter your last name, or clear your first name.": msg`Enter your last name, or clear your first name.`,
  "Enter your first name, or clear your last name.": msg`Enter your first name, or clear your last name.`,
};

// Localize form and service errors without changing the validation or save flow.
export function getEditProfileMessage(message: string, i18n: I18n) {
  const t = i18n._.bind(i18n);
  const descriptor = Object.hasOwn(messages, message)
    ? messages[message]
    : undefined;
  return descriptor ? t(descriptor) : getSharedFormMessage(message, i18n);
}
