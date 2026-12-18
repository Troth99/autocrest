"use client";

import { useState } from "react";
import { cn } from "cn";

export default function ProfileAvatar({
  src,
  alt,
  initials,
  size,
  className,
  fallbackClassName,
  priority = false,
}: {
  src: string | null;
  alt: string;
  initials: string;
  size: number;
  className?: string;
  fallbackClassName?: string;
  priority?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src && src !== failedSrc);

  return (
    <span className={cn("relative inline-flex shrink-0 overflow-hidden rounded-full", className)}>
      <span
        aria-hidden={showImage}
        className={cn("flex size-full items-center justify-center", fallbackClassName)}
      >
        {initials}
      </span>
      {showImage && (
        // The saved URL is already resized on upload; paint it without a loading-state gate.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src!}
          alt={alt}
          referrerPolicy="no-referrer"
          width={size}
          height={size}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="absolute inset-0 size-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      )}
    </span>
  );
}
