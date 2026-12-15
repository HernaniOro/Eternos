import type { NextConfig } from "next";

const isCapacitor = process.env.BUILD_TARGET === "capacitor";
// The Android app serves the site from its root; GitHub Pages serves it under /Eternos.
const basePath = isCapacitor ? "" : "/Eternos";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Next adds basePath to its own links but not to metadata URLs such as the manifest and icons.
  env: { BASE_PATH: basePath },
  ...(basePath
    ? {
        basePath,
        assetPrefix: `${basePath}/`,
      }
    : {}),
};

export default nextConfig;
