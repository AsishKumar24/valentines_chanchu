import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static export for Netlify
  output: 'standalone',
  images: {
    unoptimized: true, // Required for static export
  },
};

export default nextConfig;
