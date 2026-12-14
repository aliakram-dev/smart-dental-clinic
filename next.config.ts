import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones on the same network load dev scripts (otherwise the page has no JavaScript there).
  // These are this PC's LAN IPs (Wi-Fi and Windows mobile hotspot); update them if they change.
  allowedDevOrigins: ["10.5.21.57", "10.5.22.93", "192.168.137.1"],
  images: {
    // Serve modern formats; the source photos are large Pexels JPGs.
    formats: ["image/avif", "image/webp"],
    // Photos staff upload in /admin live in the public "clinic-images" bucket of Supabase Storage.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/clinic-images/**" }],
  },
  experimental: {
    serverActions: {
      // Photo uploads in /admin: the bucket allows 5 MB, plus room for the form's own data.
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
