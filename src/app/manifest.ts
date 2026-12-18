import { msg } from "@lingui/core/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import type { MetadataRoute } from "next";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const i18n = await initLingui();
  return {
    id: "/",
    name: "AutoCrest",
    short_name: "AutoCrest",
    description: i18n._(msg`A connected view of your vehicle's lifecycle.`),
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#111113",
    theme_color: "#111113",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
