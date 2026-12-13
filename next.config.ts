import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve modern formats; the source photos are large Pexels JPGs.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
