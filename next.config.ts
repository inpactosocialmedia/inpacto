import type { NextConfig } from "next";

const basePath = process.env.NODE_ENV === "production" ? "/inpacto" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
