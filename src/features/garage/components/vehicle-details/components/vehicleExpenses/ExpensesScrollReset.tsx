"use client";

import { useLayoutEffect } from "react";

export default function ExpensesScrollReset() {
  useLayoutEffect(() => {
    document.scrollingElement?.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  return null;
}
