"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function FooterVisibility({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  if (pathname === "/reset-password" || pathname === "/forgot-password") {
    return null;
  }

  return children;
}
