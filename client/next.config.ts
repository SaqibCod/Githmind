import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const backendOrigin =
      process.env.BACKEND_ORIGIN ??
      (process.env.NODE_ENV === "development" ? "http://localhost:8080" : undefined);

    if (!backendOrigin) {
      throw new Error("BACKEND_ORIGIN must be set for production builds");
    }

    return [
      {
        source: "/backend/:path*",
        destination: `${backendOrigin.replace(/\/+$/, "")}/:path*`,
      },
    ];
  },
  images: {
    // GitHub profile photos, used for the signed-in user's avatar
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
