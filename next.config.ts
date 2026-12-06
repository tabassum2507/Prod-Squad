import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep links from the first version of Prod Squad working.
  async redirects() {
    return [
      { source: "/playbook", destination: "/learn", permanent: true },
      { source: "/playbook/:slug", destination: "/learn", permanent: true },
      { source: "/interview", destination: "/practice", permanent: true },
    ];
  },
};

export default nextConfig;
