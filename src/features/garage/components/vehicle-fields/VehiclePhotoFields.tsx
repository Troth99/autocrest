"use client";

import { Trans, useLingui } from "@lingui/react/macro";

import { useRef, useState, type ChangeEvent } from "react";
import { ImagePlus } from "lucide-react";
import { getVehicleFormMessage } from "@/features/garage/utils/getVehicleFormMessage";

type Props = {
  photoFile: File | null;
  photoError: string | null;
  onPhotoChange: (file: File | null) => void;
  onPhotoError: (error: string | null) => void;
};

export default function VehiclePhotoFields({
  photoFile,
  photoError,
  onPhotoChange,
  onPhotoError,
}: Props) {
  const { t, i18n } = useLingui();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const readerRef = useRef<FileReader | null>(null);

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type) || file.size > 2 * 1024 * 1024) {
      onPhotoError(t`Choose a JPG, PNG or WebP image under 2 MB.`);
      return;
    }

    onPhotoError(null);
    readerRef.current?.abort();
    const fileReader = new FileReader();
    readerRef.current = fileReader;

    fileReader.onload = () => {
      if (typeof fileReader.result !== "string") return;
      onPhotoChange(file);
      setPreviewUrl(fileReader.result);
    };
    fileReader.onerror = () => {
      onPhotoError(t`Could not read the photo. Please try again.`);
    };
    fileReader.readAsDataURL(file);
  }

  function handleRemovePhoto() {
    readerRef.current?.abort();
    onPhotoChange(null);
    onPhotoError(null);
    setPreviewUrl(null);
  }

  return (
    <fieldset className="content-card vehicle-form-section">
      <legend className="sr-only">
        <Trans>Vehicle photo</Trans>
      </legend>
      <h2 className="section-title">
        <Trans>Vehicle photo</Trans>
      </h2>
      <p id="vehicle-photo-help" className="mt-1 text-sm text-muted">
        <Trans>Choose a JPG, PNG or WebP image. Maximum 2 MB.</Trans>
      </p>

      {previewUrl && (
        <div className="mt-4 overflow-hidden rounded-xl border border-line">
          {/* Local file previews do not need image optimization. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt={t`Selected vehicle photo`}
            className="h-56 w-full object-contain bg-input/30"
          />
        </div>
      )}

      <div className="vehicle-photo-upload">
        <div className="flex items-center gap-3">
          <span className="vehicle-photo-icon">
            <ImagePlus className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <label
              htmlFor="vehicle-photo"
              className="cursor-pointer text-sm font-semibold text-text-primary"
            >
              {photoFile ? t`Change photo` : t`Choose photo`}
            </label>
            <p className="mt-0.5 text-xs text-muted">
              <Trans>Add a photo to recognise your vehicle at a glance.</Trans>
            </p>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <input
            id="vehicle-photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-describedby={
              photoError
                ? "vehicle-photo-help vehicle-photo-error"
                : "vehicle-photo-help"
            }
            aria-invalid={Boolean(photoError)}
            aria-label={t`Choose vehicle photo`}
            className="peer sr-only"
            onChange={handlePhotoChange}
          />
          <label
            htmlFor="vehicle-photo"
            className="button-base button-secondary shrink-0 cursor-pointer rounded-lg px-4 py-2.5 text-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring"
          >
            <Trans>Choose file</Trans>
          </label>
          <span className="truncate text-sm text-muted" aria-live="polite">
            {photoFile?.name ?? t`No file chosen`}
          </span>
        </div>

        {photoFile && (
          <p role="status" className="truncate text-xs text-muted">
            {photoFile.name} ·{" "}
            {i18n.number(photoFile.size / (1024 * 1024), {
              maximumFractionDigits: 2,
            })}{" "}
            MB
            {" · "}
            <Trans>Ready to save</Trans>
          </p>
        )}

        {photoFile && (
          <button
            type="button"
            className="vehicle-photo-remove"
            onClick={handleRemovePhoto}
          >
            <Trans>Remove photo</Trans>
          </button>
        )}

        {photoError && (
          <p
            id="vehicle-photo-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {getVehicleFormMessage(photoError, i18n)}
          </p>
        )}
      </div>
    </fieldset>
  );
}
