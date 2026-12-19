import type { NextConfig } from "next";

// GitHub Pages serves the site from /Portfolio-Fady; `npm run dev` serves it from /.
const isProd = process.env.NODE_ENV === "production";
const repo = "/Portfolio-Fady";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: isProd ? repo : undefined,
  assetPrefix: isProd ? repo : undefined,
};

export default nextConfig;
