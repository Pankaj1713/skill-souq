import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: false,
  images: {
    domains: ['209.126.2.133', 'localhost'],
  },
};

export default nextConfig;
