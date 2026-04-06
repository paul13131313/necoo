import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/necoo",
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: "/necoo",
  },
};

export default nextConfig;
