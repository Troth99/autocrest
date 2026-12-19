import type { I18n, MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

const messages: Record<string, MessageDescriptor> = {
  "A primary vehicle is already set. Uncheck 'Set as my primary vehicle' to add another vehicle.": msg`A primary vehicle is already set. Uncheck 'Set as my primary vehicle' to add another vehicle.`,
  "A vehicle with these unique details already exists.": msg`A vehicle with these unique details already exists.`,
  "Enter a whole positive number or zero.": msg`Enter a whole positive number or zero.`,
  "Enter a whole number greater than zero, or leave this field blank.": msg`Enter a whole number greater than zero, or leave this field blank.`,
  "Enter a positive price with up to two decimal places.": msg`Enter a positive price with up to two decimal places.`,
  "Make is required.": msg`Make is required.`,
  "Model is required.": msg`Model is required.`,
  "Manufacture year is required.": msg`Manufacture year is required.`,
  "Enter a valid four-digit year.": msg`Enter a valid four-digit year.`,
  "Enter a year from 1886 onwards.": msg`Enter a year from 1886 onwards.`,
  "Manufacture year is too far in the future.": msg`Manufacture year is too far in the future.`,
  "Choose a fuel type.": msg`Choose a fuel type.`,
  "Choose a transmission.": msg`Choose a transmission.`,
  "Mileage is required.": msg`Mileage is required.`,
  "Mileage must be a whole positive number or zero.": msg`Mileage must be a whole positive number or zero.`,
  "Mileage is too large.": msg`Mileage is too large.`,
  "Choose a currency when entering a purchase price.": msg`Choose a currency when entering a purchase price.`,
  "Could not verify your session.": msg`Could not verify your session.`,
  "Document scanning is not configured.": msg`Document scanning is not configured.`,
  "Please select a document image.": msg`Please select a document image.`,
  "Choose a JPEG, PNG or WebP image.": msg`Choose a JPEG, PNG or WebP image.`,
  "The image must be 5 MB or smaller.": msg`The image must be 5 MB or smaller.`,
  "The scan did not finish. Please try again.": msg`The scan did not finish. Please try again.`,
  "Could not read the document. Try a clearer photo.": msg`Could not read the document. Try a clearer photo.`,
  "Could not validate the extracted details.": msg`Could not validate the extracted details.`,
  "No vehicle details were readable in this photo.": msg`No vehicle details were readable in this photo.`,
  "The scanning service took too long. Please try again.": msg`The scanning service took too long. Please try again.`,
  "Could not process the document. Please try again.": msg`Could not process the document. Please try again.`,
  "Document scanning failed. Please try again later.": msg`Document scanning failed. Please try again later.`,
  "Gemini is temporarily unavailable. Automatic retries did not succeed. Please try again shortly.": msg`Gemini is temporarily unavailable. Automatic retries did not succeed. Please try again shortly.`,
  "The scanning API key is invalid or expired. Check the server configuration.": msg`The scanning API key is invalid or expired. Check the server configuration.`,
  "The scanning API key or project does not have permission to use this service.": msg`The scanning API key or project does not have permission to use this service.`,
  "The Gemini project has reached its quota or rate limit. Check Google AI Studio usage or try again later.": msg`The Gemini project has reached its quota or rate limit. Check Google AI Studio usage or try again later.`,
  "The scanning service rejected the image or extraction format. Check the server request configuration.": msg`The scanning service rejected the image or extraction format. Check the server request configuration.`,
  "The configured scanning model is unavailable for this API project.": msg`The configured scanning model is unavailable for this API project.`,
  "Please correct the highlighted fields.": msg`Please correct the highlighted fields.`,
  "Could not complete the vehicle operation. Please try again.": msg`Could not complete the vehicle operation. Please try again.`,
  "The vehicle details do not meet a database rule. Check the supplied values.": msg`The vehicle details do not meet a database rule. Check the supplied values.`,
  "Your account is not allowed to save this vehicle. Check the vehicles access policies.": msg`Your account is not allowed to save this vehicle. Check the vehicles access policies.`,
  "Could not save the vehicle.": msg`Could not save the vehicle.`,
  "Could not update the vehicle photo. Please try again.": msg`Could not update the vehicle photo. Please try again.`,
  "Invalid vehicle ID format.": msg`Invalid vehicle ID format.`,
  "Choose another photo. The prepared image versions are invalid.": msg`Choose another photo. The prepared image versions are invalid.`,
  "This vehicle is not available for photo upload.": msg`This vehicle is not available for photo upload.`,
  "Photo upload failed. Please try again.": msg`Photo upload failed. Please try again.`,
  "Could not attach the photo to the vehicle.": msg`Could not attach the photo to the vehicle.`,
  "Photo upload failed and its uploaded files could not be cleaned up.": msg`Photo upload failed and its uploaded files could not be cleaned up.`,
  "Choose a JPG, PNG or WebP image under 2 MB.": msg`Choose a JPG, PNG or WebP image under 2 MB.`,
  "Could not save the vehicle. Please try again.": msg`Could not save the vehicle. Please try again.`,
  "Your vehicle is saved, but its photo could not be uploaded. Retry below or continue to the garage.": msg`Your vehicle is saved, but its photo could not be uploaded. Retry below or continue to the garage.`,
  "Could not load models.": msg`Could not load models.`,
  "This image could not be opened. Please choose another photo.": msg`This image could not be opened. Please choose another photo.`,
  "Your browser could not prepare the image.": msg`Your browser could not prepare the image.`,
  "Your browser could not create a WebP image.": msg`Your browser could not create a WebP image.`,
  "The prepared image is too large. Please choose another photo.": msg`The prepared image is too large. Please choose another photo.`,
  "Please sign in again.": msg`Please sign in again.`,
  "Could not verify your session. Please try again.": msg`Could not verify your session. Please try again.`,
  "Please complete two-factor authentication first.": msg`Please complete two-factor authentication first.`,
  "Enter a 2-letter code, such as BG.": msg`Enter a 2-letter code, such as BG.`,
  "Enter a 3-letter code, such as EUR.": msg`Enter a 3-letter code, such as EUR.`,
  "Enter a valid date.": msg`Enter a valid date.`,
  "Enter a valid number within the allowed range.": msg`Enter a valid number within the allowed range.`,
  "Choose a valid option.": msg`Choose a valid option.`,
};

// Translate known form/service messages when displayed; keep server validation locale-independent.
export function getVehicleFormMessage(message: string, i18n: I18n) {
  const t = i18n._.bind(i18n);
  const descriptor = messages[message];
  if (descriptor) return t(descriptor);
  if (message.startsWith("Invalid ISO date"))
    return t(messages["Enter a valid date."]);
  if (
    message.startsWith("Invalid option") ||
    message.startsWith("Invalid input")
  )
    return t(messages["Choose a valid option."]);
  if (message.startsWith("Too big") || message.startsWith("Too small"))
    return t(messages["Enter a valid number within the allowed range."]);
  const saveError = message.match(
    /^Could not save the vehicle \((.+)\)\. Please try again\.$/,
  );
  if (saveError) {
    const code = saveError[1];
    return t(msg`Could not save the vehicle (${code}). Please try again.`);
  }
  return message;
}
