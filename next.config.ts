import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // lets a phone on the same network load the dev server
  allowedDevOrigins: ["10.0.0.229"],
};

export default nextConfig;
