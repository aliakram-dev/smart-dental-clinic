import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones on the same network load dev scripts (otherwise the page has no JavaScript there).
  // These are this PC's LAN IPs (Wi-Fi and Windows mobile hotspot); update them if they change.
  allowedDevOrigins: ["10.5.21.57", "10.5.22.93", "192.168.137.1"],
  images: {
    // Serve modern formats; the source photos are large Pexels JPGs.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
