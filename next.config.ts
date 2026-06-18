import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
    ],
  },
  // Skip image optimization for framer assets during build (we ship local copies)
  experimental: {
    optimizePackageImports: ["gsap", "@gsap/react"],
  },
};

export default nextConfig;
