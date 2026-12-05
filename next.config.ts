import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    localPatterns: [
      { pathname: "/images/projects/**" },
      { pathname: "/images/sauli/**" },
    ],
  },
};
export default nextConfig;
