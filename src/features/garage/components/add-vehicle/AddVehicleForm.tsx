"use client";

import { useLingui } from "@lingui/react/macro";

import Link from "next/link";
import { X } from "lucide-react";
import { buttonVariants } from "@/shared/components/ui/button";
import useAddVehicleController from "@/features/garage/hooks/useAddVehicleController";
import SubmittingFormAddCar from "./components/SubmittingFormAddCar";
import VehicleFormHeader from "./components/VehicleFormHeader";
import VehicleDocumentScan from "./components/VehicleDocumentScan";
import VehiclePhotoFields from "../vehicle-fields/VehiclePhotoFields";
import VehicleBasicFields from "../vehicle-fields/VehicleBasicFields";
import VehicleRegistrationFields from "../vehicle-fields/VehicleRegistrationFields";
import VehicleTechnicalFields from "../vehicle-fields/VehicleTechnicalFields";
import VehicleMileageFields from "../vehicle-fields/VehicleMileageFields";
import VehiclePurchaseFields from "../vehicle-fields/VehiclePurchaseFields";
import VehicleAdditionalDetails from "../vehicle-fields/VehicleAdditionalDetails";
import type { VehicleMake } from "@/features/garage/types/vehicle-catalog";
import { getVehicleFormMessage } from "@/features/garage/utils/getVehicleFormMessage";

export default function AddVehicleForm({
  makes: initialMakes,
}: {
  makes: VehicleMake[];
}) {
  const { t, i18n } = useLingui();
  const { autofill, submission, handleRegistrationChange } =
    useAddVehicleController(initialMakes);

  return (
    <main className="page-shell">
      <VehicleFormHeader />

      <form
        noValidate
        className="vehicle-form grid gap-4"
        action={submission.formAction}
        // Keep entered values when validation or photo upload fails.
        onReset={(event) => event.preventDefault()}
      >
        <input type="hidden" name="vehicleType" value="car" />

        <fieldset
          disabled={
            submission.isSubmitting || Boolean(submission.state.savedVehicleId)
          }
          className="contents"
        >
          <VehicleDocumentScan onExtracted={autofill.handleDocumentExtracted} />
        </fieldset>

        <fieldset disabled={submission.isSubmitting} className="contents">
          <VehiclePhotoFields
            photoFile={submission.photoFile}
            photoError={submission.photoError}
            onPhotoChange={submission.setPhotoFile}
            onPhotoError={submission.setPhotoError}
          />
        </fieldset>
        <fieldset
          disabled={
            submission.isSubmitting || Boolean(submission.state.savedVehicleId)
          }
          className="grid min-w-0 gap-5 border-0 p-0 xl:grid-cols-2"
        >
          <VehicleBasicFields
            errors={submission.fieldErrors}
            onClearFieldError={submission.clearFieldError}
            values={autofill.documentValues}
            onFieldChange={autofill.handleFieldChange}
            makes={autofill.makes}
            selectedMake={autofill.selectedMake}
            onMakeChange={autofill.handleMakeChange}
            models={autofill.models}
            selectedModel={autofill.selectedModel}
            onModelChange={autofill.handleModelChange}
            isLoadingModels={autofill.isLoadingModels}
            modelsError={autofill.modelsError}
            onRetryModels={autofill.retryModels}
          />
          <VehicleRegistrationFields
            errors={submission.fieldErrors}
            onClearFieldError={submission.clearFieldError}

            values={autofill.documentValues}
            onChange={handleRegistrationChange}
          />
          <VehicleTechnicalFields
            errors={submission.fieldErrors}
            onClearFieldError={submission.clearFieldError}

            values={autofill.documentValues}
            onFieldChange={autofill.handleFieldChange}
          />
          <VehicleMileageFields
            errors={submission.fieldErrors}
            onClearFieldError={submission.clearFieldError}
          />
          <VehiclePurchaseFields
            errors={submission.fieldErrors}
            onClearFieldError={submission.clearFieldError}
          />
          <VehicleAdditionalDetails
            errors={submission.fieldErrors}
            onClearFieldError={submission.clearFieldError}
          />
        </fieldset>

        {submission.state.error &&
          (submission.state.error !==
            "Please correct the highlighted fields." ||
            Object.values(submission.fieldErrors).some(Boolean)) && (
            <p role="alert" className="text-sm text-destructive">
              {getVehicleFormMessage(submission.state.error, i18n)}
            </p>
          )}
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/garrage"
            className={buttonVariants({
              variant: "outline",
              className: "h-12 gap-2.5 px-6 text-base",
            })}
          >
            <X className="size-5" aria-hidden="true" />
            {submission.state.savedVehicleId
              ? t`Continue to garage`
              : t`Cancel`}
          </Link>
          <SubmittingFormAddCar
            savedVehicleId={submission.state.savedVehicleId}
            hasPhoto={Boolean(submission.photoFile)}
          />
        </div>
      </form>
    </main>
  );
}
