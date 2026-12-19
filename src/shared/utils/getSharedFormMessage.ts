import type { I18n, MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

const messages: Record<string, MessageDescriptor> = {
  "Choose a JPG, PNG or WebP image under 2 MB.": msg`Choose a JPG, PNG or WebP image under 2 MB.`,
  "This image could not be opened. Please choose another photo.": msg`This image could not be opened. Please choose another photo.`,
  "Your browser could not prepare the image.": msg`Your browser could not prepare the image.`,
  "Your browser could not create a WebP image.": msg`Your browser could not create a WebP image.`,
  "The prepared image is too large. Please choose another photo.": msg`The prepared image is too large. Please choose another photo.`,
  "Please sign in again.": msg`Please sign in again.`,
  "Could not verify your session. Please try again.": msg`Could not verify your session. Please try again.`,
  "Please complete two-factor authentication first.": msg`Please complete two-factor authentication first.`,
};

export function getSharedFormMessage(message: string, i18n: I18n): string {
  const t = i18n._.bind(i18n);
  const descriptor = Object.hasOwn(messages, message)
    ? messages[message]
    : undefined;
  return descriptor ? t(descriptor) : message;
}
