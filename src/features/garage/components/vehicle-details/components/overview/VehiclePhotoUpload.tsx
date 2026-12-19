"use client";

import { getVehicleDetailsError } from "@/features/garage/utils/getVehicleDetailsMessage";

import { useLingui } from "@lingui/react/macro";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, LoaderCircle, X } from "lucide-react";
import { prepareVehiclePhotoUpload } from "@/shared/utils/prepareImageUpload";
import {
  uploadVehiclePhoto,
  removeVehiclePhotos,
} from "@/features/garage/actions/vehicle-photo.actions";

type Props = {
  vehicleId: string;
  hasPhoto: boolean;
};

export default function VehiclePhotoUpload({ vehicleId, hasPhoto }: Props) {
  const { t, i18n } = useLingui();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadInProgress = useRef(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUpload(file: File) {
    if (uploadInProgress.current) return;
    if (file.size === 0 || file.size > 2 * 1024 * 1024) {
      setError(t`Choose a JPG, PNG or WebP image under 2 MB.`);
      return;
    }
    uploadInProgress.current = true;
    setIsUploading(true);
    setError(null);

    try {
      const preparedPhoto = await prepareVehiclePhotoUpload(file);
      const result = await uploadVehiclePhoto(vehicleId, preparedPhoto);
      if (result.error !== null) throw new Error(result.error);
      router.refresh();
    } catch (error) {
      setError(
        getVehicleDetailsError(
          error instanceof Error ? error.message : "",
          i18n,
          t`Photo upload failed.`,
        ),
      );
    } finally {
      uploadInProgress.current = false;
      setIsUploading(false);
    }
  }
  async function handleRemove() {
    if (!hasPhoto || uploadInProgress.current) return;

    uploadInProgress.current = true;
    setIsRemoving(true);
    setError(null);

    try {
      const result = await removeVehiclePhotos(vehicleId);
      if (result.error !== null) throw new Error(result.error);
      router.refresh();
    } catch (error) {
      setError(
        getVehicleDetailsError(
          error instanceof Error ? error.message : "",
          i18n,
          t`Could not remove photo.`,
        ),
      );
    } finally {
      uploadInProgress.current = false;
      setIsRemoving(false);
    }
  }
  return (
    <div className="flex flex-col items-center gap-2">
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-line bg-panel p-2 text-xs text-destructive"
        >
          {error}
        </p>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-label={t`Choose vehicle photo (JPG, PNG or WebP, maximum 2 MB)`}
        className="hidden"
        disabled={isUploading || isRemoving}
        onChange={async (event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) await handleUpload(file);
        }}
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={isUploading || isRemoving}
          className="vehicle-detail-action cursor-pointer"
          onClick={() => inputRef.current?.click()}
          title={t`JPG, PNG or WebP, maximum 2 MB`}
        >
          {isUploading ? (
            <LoaderCircle
              className="size-4 motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Camera className="size-4" aria-hidden="true" />
          )}
          <span role="status">
            {isUploading
              ? t`Uploading...`
              : hasPhoto
                ? t`Change photo`
                : t`Add photo`}
          </span>
        </button>
        {hasPhoto && (
          <button
            type="button"
            onClick={handleRemove}
            disabled={isUploading || isRemoving}
            aria-label={
              isRemoving ? t`Removing all photos` : t`Remove all vehicle photos`
            }
            title={t`Remove all vehicle photos`}
            className="vehicle-detail-action enabled:cursor-pointer enabled:hover:border-destructive enabled:hover:bg-destructive/10 enabled:hover:text-destructive focus-visible:outline-2 focus-visible:outline-destructive"
          >
            {isRemoving ? (
              <LoaderCircle
                className="size-4 motion-safe:animate-spin"
                aria-hidden="true"
              />
            ) : (
              <X className="size-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
