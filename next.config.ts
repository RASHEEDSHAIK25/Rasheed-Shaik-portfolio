import type { NextConfig } from "next";

/**
 * On Vercel, Next.js handles routing and static optimization natively (output: 'export' not needed).
 * When building for GitHub Pages or local static export, output is set to 'export'.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isVercel = Boolean(process.env.VERCEL);

const nextConfig: NextConfig = {
  ...(isVercel ? {} : { output: "export" }),
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    externalDir: true,
  },
};

export default nextConfig;
