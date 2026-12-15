"use client";

import { useLingui } from "@lingui/react/macro";
import { useCallback, useState, type ReactNode } from "react";
import LoadingSpinner from "@/shared/components/Loader/Loader";

type Props = {
  children: ReactNode;
};

export default function VehicleCardReveal({ children }: Props) {
  const { t } = useLingui();
  const [isReady, setIsReady] = useState(false);

  const checkLoadedPhoto = useCallback((container: HTMLDivElement | null) => {
    if (!container) {
      return;
    }

    function checkPhoto() {
      const card = container?.querySelector("[data-vehicle-card]");
      if (!card) return;

      const photo = card.querySelector("img");
      if (!photo || photo.complete) {
        setIsReady(true);
        observer.disconnect();
      }
    }

    // The server card may arrive after this wrapper, with an already cached image.
    const observer = new MutationObserver(checkPhoto);
    observer.observe(container, { childList: true, subtree: true });
    checkPhoto();

    return () => observer.disconnect();
  }, []);

  function handlePhotoReady() {
    setIsReady(true);
  }

  return (
    <div
      ref={checkLoadedPhoto}
      onLoadCapture={handlePhotoReady}
      onErrorCapture={handlePhotoReady}
    >
      {!isReady && <LoadingSpinner message={t`Loading vehicle...`} />}
      <div hidden={!isReady}>{children}</div>
    </div>
  );
}
