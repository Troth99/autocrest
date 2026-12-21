"use client";

import { getVehicleDetailsError } from "@/features/garage/utils/getVehicleDetailsMessage";

import { Trans, useLingui } from "@lingui/react/macro";

import {
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import { Camera, CarFront, LoaderCircle, X } from "lucide-react";
import { prepareVehiclePhotoUpload } from "@/shared/utils/prepareImageUpload";
import {
  uploadVehiclePhoto,
  removeVehiclePhotos,
} from "@/features/garage/actions/vehicle-photo.actions";

type Props = {
  vehicleId: string;
  name: string;
  photoUrl?: string | null;
  photoSrcSet?: string;
};

export default function VehiclePhotoUpload({
  vehicleId,
  name,
  photoUrl,
  photoSrcSet,
}: Props) {
  const { t, i18n } = useLingui();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadInProgress = useRef(false);
  const previewUrlRef = useRef<string | null>(null);
  const [isUploading, startUploadTransition] = useTransition();

  const [optimisticPhotoUrl, setOptimisticPhotoUrl] = useOptimistic(
    photoUrl ?? null,
  );
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasPhoto = Boolean(photoUrl);
  const isPreview = optimisticPhotoUrl?.startsWith("blob:") ?? false;

  useEffect(() => {
    const previewUrl = previewUrlRef.current;
    if (!isUploading && previewUrl && previewUrl !== optimisticPhotoUrl) {
      URL.revokeObjectURL(previewUrl);
      previewUrlRef.current = null;
    }
  }, [isUploading, optimisticPhotoUrl]);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  function handleUpload(file: File) {
    if (uploadInProgress.current || isUploading || isRemoving) return;
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size === 0 ||
      file.size > 2 * 1024 * 1024
    ) {
      setError(t`Choose a JPG, PNG or WebP image under 2 MB.`);
      return;
    }
    uploadInProgress.current = true;
    setError(null);

    startUploadTransition(async () => {
      try {
        if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
        const previewUrl = URL.createObjectURL(file);
        previewUrlRef.current = previewUrl;
        setOptimisticPhotoUrl(previewUrl);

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
      }
    });
  }
  async function handleRemove() {
    if (!hasPhoto || uploadInProgress.current || isUploading || isRemoving)
      return;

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
    <div className="w-full min-w-0 border-b border-line lg:border-r lg:border-b-0">
      <div className="vehicle-heading-photo" aria-busy={isUploading}>
        {optimisticPhotoUrl ? (
          // A local preview must not use the saved photo's responsive sources.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={optimisticPhotoUrl}
            alt={name}
            srcSet={isPreview ? undefined : photoSrcSet}
            sizes="(min-width: 1280px) 593px, (min-width: 1024px) 46vw, calc(100vw - 32px)"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <>
            <CarFront
              className="size-20 stroke-[1.25] text-info"
              aria-hidden="true"
            />
            <span className="text-xs text-muted">
              <Trans>No photo added</Trans>
            </span>
          </>
        )}
      </div>
      <div className="border-t border-line p-3">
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
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) handleUpload(file);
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
                  isRemoving
                    ? t`Removing all photos`
                    : t`Remove all vehicle photos`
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
      </div>
    </div>
  );
}
