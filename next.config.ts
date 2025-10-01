import type { NextConfig } from "next";
const { i18n } = require("./next-i18next.config");

const nextConfig: NextConfig = {
  reactStrictMode: false,
  i18n,
  images: {
    domains: ["209.126.2.133", "localhost","vz-9413cf18-9be.b-cdn.net"],
  },
};

export default nextConfig;
