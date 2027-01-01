"use client";

import { Trans, useLingui } from "@lingui/react/macro";
import { getServiceFormMessage } from "@/features/garage/utils/getServiceFormMessage";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ServiceAdditionalDetails from "./components/additional-details/ServiceAdditionalDetails";
import ServiceCost from "./components/ServiceCost";
import ServiceDetails from "./components/ServiceDetails";
import ServiceReminder from "./components/ServiceReminder";
import { addVehicleService } from "@/features/garage/actions/vehicle-record.actions";
import type { AddServiceFormState } from "@/features/garage/types/add-service-form";
import { useRouter } from "next/navigation";
import AddServiceButton from "./components/AddServiceButton";

type Props = {
  vehicleId: string;
  inModal?: boolean;
  onSavingChange?: (saving: boolean) => void;
};
export default function AddService({
  vehicleId,
  inModal = false,
  onSavingChange,
}: Props) {
  const { i18n } = useLingui();
  const Container = inModal ? "div" : "main";
  const router = useRouter();
  const [errors, setErrors] = useState<AddServiceFormState>({
    error: null,
    fieldErrors: {},
  });
  const fieldErrors = Object.fromEntries(
    Object.entries(errors.fieldErrors).map(([field, message]) => [
      field,
      getServiceFormMessage(message, i18n),
    ]),
  );

  const [isSaving, setIsSaving] = useState(false);
  const mounted = useRef(false);
  const saving = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  async function addServiceHandler(formData: FormData): Promise<void> {
    if (saving.current) return;
    saving.current = true;
    setIsSaving(true);
    onSavingChange?.(true);
    let saved = false;
    const values = Object.fromEntries(formData.entries());
    try {
      const result = await addVehicleService(vehicleId, values);
      if (!mounted.current) return;
      if (result.error || Object.keys(result.fieldErrors).length > 0) {
        setErrors(result);
        return;
      }
      saved = true;
      router.replace(`/vehicles/${vehicleId}`);
      router.refresh();
    } catch {
      if (!mounted.current) return;
      setErrors({
        error: "Could not save the service. Please try again.",
        fieldErrors: {},
      });
    } finally {
      if (mounted.current && !saved) {
        saving.current = false;
        setIsSaving(false);
        onSavingChange?.(false);
      }
    }
  }

  return (
    <Container
      className={
        inModal
          ? "w-full min-w-0"
          : "mx-auto w-full min-w-0 max-w-4xl px-4 py-8 sm:px-6 sm:py-10"
      }
    >
      <div className="min-w-0">
        {!inModal && (
          <header className="mb-6">
            <p className="vehicle-heading-eyebrow">
              <Trans>My garage / Service</Trans>
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-text-primary">
              <Trans>Add car service</Trans>
            </h1>
            <p className="mt-2 text-sm text-muted">
              <Trans>
                Record maintenance or a repair. Start with the service type,
                date and mileage.
              </Trans>
            </p>
          </header>
        )}
        <form
          className="vehicle-form grid min-w-0 gap-4"
          aria-busy={isSaving}
          noValidate
          action={addServiceHandler}
          onReset={(event) => event.preventDefault()}
        >
          <fieldset className="content-card vehicle-form-section space-y-4">
            <legend className="sr-only">
              <Trans>Service details</Trans>
            </legend>
            <ServiceDetails errors={fieldErrors} />
          </fieldset>

          <fieldset className="content-card vehicle-form-section space-y-4">
            <ServiceCost errors={fieldErrors} />
          </fieldset>

          <ServiceReminder errors={fieldErrors} />

          <ServiceAdditionalDetails errors={fieldErrors} />

          {errors.error && (
            <p role="alert" className="text-sm text-red-400">
              {getServiceFormMessage(errors.error, i18n)}
            </p>
          )}

          <footer className="flex justify-end gap-3 border-t border-line pt-4">
            {isSaving ? (
              <button type="button" disabled className="button-base button-secondary px-5 py-2.5 disabled:cursor-not-allowed disabled:opacity-50">
                <Trans>Cancel</Trans>
              </button>
            ) : (
              <Link href={`/vehicles/${vehicleId}`} className="button-base button-secondary cursor-pointer px-5 py-2.5">
                <Trans>Cancel</Trans>
              </Link>
            )}
            <AddServiceButton isSaving={isSaving} />
          </footer>
        </form>
      </div>
    </Container>
  );
}
