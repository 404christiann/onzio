import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // Keep preview and development deployments out of search indexes.
    if (process.env.VERCEL_ENV === "production") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};

export default nextConfig;
