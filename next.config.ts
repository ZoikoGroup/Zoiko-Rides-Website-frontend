import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      // Forward the British spelling to the actual page route
      {
        source: "/help-centre",
        destination: "/help-center",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
