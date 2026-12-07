import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/bio", destination: "/about", permanent: true },
      { source: "/portfolio", destination: "/repertoire", permanent: true },
      { source: "/events", destination: "/schedule", permanent: true },
    ];
  },
};

export default nextConfig;
