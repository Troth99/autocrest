"use client";

import { useState } from "react";
import Image from "next/image";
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
  const [failedOptimizedSrc, setFailedOptimizedSrc] = useState<string | null>(
    null,
  );
  const optimizeImage = Boolean(
    src?.startsWith("https://lh3.googleusercontent.com/a/") &&
    src !== failedOptimizedSrc,
  );
  const showImage = Boolean(src && src !== failedSrc);

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full",
        className,
      )}
    >
      <span
        aria-hidden={showImage}
        className={cn(
          "flex size-full items-center justify-center",
          fallbackClassName,
        )}
      >
        {initials}
      </span>
      {showImage && src && (
        <Image
          key={`${src}-${optimizeImage}`}
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          width={size}
          height={size}
          sizes={`${size}px`}
          unoptimized={!optimizeImage}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="absolute inset-0 size-full object-cover"
          onError={() => {
            if (optimizeImage) setFailedOptimizedSrc(src);
            else setFailedSrc(src);
          }}
        />
      )}
    </span>
  );
}
