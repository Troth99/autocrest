import type { NextConfig } from "next";
import { linguiMacroSwcPlugin } from "@lingui/swc-plugin/options";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/a/**",
        search: "",
      },
    ],
  },
  experimental: {
    swcPlugins: [linguiMacroSwcPlugin()],
    agentUpgrade: "security",
    // Include CSS in production HTML to avoid blocking stylesheet requests.
    inlineCss: true,
    serverActions: {
      // Leave room for multipart overhead around document scans up to 5 MB.
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
