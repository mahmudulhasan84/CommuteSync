import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@commutesync/core", "@commutesync/db"],
};

export default nextConfig;
