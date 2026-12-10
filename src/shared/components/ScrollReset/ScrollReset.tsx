"use client";

import { useLayoutEffect } from "react";

export default function ScrollReset() {
  useLayoutEffect(() => {
    document.scrollingElement?.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  return null;
}
