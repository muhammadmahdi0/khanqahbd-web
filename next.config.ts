import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  staticPageGenerationTimeout: 180,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "api.khanqahbd.com" },
      { protocol: "http", hostname: "api.khanqahbd.com" },
      { protocol: "https", hostname: "khanqahbd.com" },
      { protocol: "https", hostname: "www.khanqahbd.com" },
      { protocol: "https", hostname: "media.hazratferozmemon.org" },
      { protocol: "https", hostname: "ghurfa-books.s3.amazonaws.com" },
    ],
  },
};

export default nextConfig;
