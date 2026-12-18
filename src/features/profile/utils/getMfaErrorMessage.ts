import type { I18n, MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

const messages: Record<string, MessageDescriptor> = {
  "Please sign in again.": msg`Please sign in again.`,
  "Could not verify your session. Please try again.": msg`Could not verify your session. Please try again.`,
  "Please complete two-factor authentication first.": msg`Please complete two-factor authentication first.`,
  "Enter the six-digit code from your authenticator app.":
    msg`Enter the six-digit code from your authenticator app.`,
  "Two-factor authentication is already enabled. Refresh this page.":
    msg`Two-factor authentication is already enabled. Refresh this page.`,
  "This setup cannot be cancelled. Refresh this page to check its status.":
    msg`This setup cannot be cancelled. Refresh this page to check its status.`,
  "This authenticator is no longer enabled. Close this window and try again.":
    msg`This authenticator is no longer enabled. Close this window and try again.`,
};

export function getMfaErrorMessage(cause: unknown, i18n: I18n) {
  const t = i18n._.bind(i18n);
  if (!(cause instanceof Error)) return null;
  if ("code" in cause && cause.code === "mfa_verification_failed") {
    return t(msg`The code is incorrect or has expired. Enter a new code.`);
  }
  const message = messages[cause.message];
  return message ? t(message) : null;
}
