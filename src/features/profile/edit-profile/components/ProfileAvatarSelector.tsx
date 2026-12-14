"use client";

import { Trans, useLingui } from "@lingui/react/macro";

import { useRef, type ChangeEvent } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import { Camera } from "lucide-react";
import { getEditProfileMessage } from "@/features/profile/utils/getEditProfileMessage";

type Props = {
  avatarPreview: string | null;
  avatarFile: File | null;
  avatarUrl: string;
  initials: string;
  isSaving: boolean;
  avatarError: string | null;
  setAvatarFile: (file: File | null) => void;
  setAvatarPreview: (url: string | null) => void;
  setAvatarError: (error: string | null) => void;
};

export default function ProfileAvatarSelector({
  avatarPreview,
  avatarFile,
  avatarUrl,
  initials,
  isSaving,
  avatarError,
  setAvatarFile,
  setAvatarPreview,
  setAvatarError,
}: Props) {
  const { t, i18n } = useLingui();
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const readerRef = useRef<FileReader | null>(null);

  function avatarChangeHandler(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    event.target.value = "";
    if (!file) return;

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 2 * 1024 * 1024
    ) {
      setAvatarError(t`Choose a JPG, PNG or WebP image under 2 MB.`);
      return;
    }

    setAvatarError(null);
    readerRef.current?.abort();
    
    const fileReader = new FileReader();
    readerRef.current = fileReader;

    fileReader.onload = () => {
      if (typeof fileReader.result !== "string") return;
      setAvatarFile(file);
      setAvatarPreview(fileReader.result);
    };
    fileReader.onerror = () => {
      setAvatarError(t`Could not read the photo. Please try again.`);
    };
    fileReader.readAsDataURL(file);
  }

  function handleUndoAvatar() {
    readerRef.current?.abort();
    setAvatarFile(null);
    setAvatarPreview(null);
    setAvatarError(null);
  }

  return (
    <section aria-labelledby="photo-heading">
      <h3
        id="photo-heading"
        className="text-sm font-semibold text-text-primary"
      >
        <Trans>Profile photo</Trans>
      </h3>
      <p className="mt-1 text-sm text-muted">
        <Trans>Give your profile a personal touch.</Trans>
      </p>
      <div className="profile-avatar-upload">
        <div className="relative shrink-0">
          <Avatar className="size-24 ring-4 ring-info/10">
            {(avatarPreview || avatarUrl) && (
              <AvatarImage
                src={avatarPreview || avatarUrl}
                alt={t`Profile photo preview`}
              />
            )}
            <AvatarFallback className="bg-info-soft text-2xl font-medium text-info">
              {initials}
            </AvatarFallback>
          </Avatar>
          <span className="profile-avatar-badge">
            <Camera className="size-4" aria-hidden="true" />
          </span>
        </div>
        <div className="min-w-0 w-full flex-1 space-y-3">
          <div>
            <p className="text-sm font-medium text-text-primary">
              {avatarFile ? t`Looking good!` : t`Your photo, your profile`}
            </p>
            <p id="avatar-help" className="mt-1 field-description">
              <Trans>JPG, PNG or WebP. Max 2 MB.</Trans>
            </p>
          </div>
          <input
            ref={avatarInputRef}
            className="hidden"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label={t`Choose profile photo`}
            aria-describedby="avatar-help"
            disabled={isSaving}
            onChange={avatarChangeHandler}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isSaving}
              className="h-10 cursor-pointer gap-2 rounded-xl border-info-border bg-info-soft px-4 text-info hover:bg-info/20 hover:text-info"
              onClick={() => avatarInputRef.current?.click()}
            >
              <Camera aria-hidden="true" />
              {avatarFile || avatarUrl ? t`Change photo` : t`Choose photo`}
            </Button>
            {avatarFile && (
              <Button
                type="button"
                variant="ghost"
                disabled={isSaving}
                className="h-10 cursor-pointer rounded-xl px-3 text-muted"
                onClick={handleUndoAvatar}
              >
                <Trans>Undo</Trans>
              </Button>
            )}
          </div>
          {avatarFile && (
            <p role="status" className="truncate text-xs text-muted">
              {avatarFile.name}{" · "}<Trans>Ready to save</Trans>
            </p>
          )}
          {avatarError && (
            <p role="alert" className="text-xs text-destructive">
              {getEditProfileMessage(avatarError, i18n)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
