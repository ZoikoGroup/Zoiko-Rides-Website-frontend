import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Runs as a Node container on website-vm (the Rykko chat API runs in-process).
  output: "standalone",
  images: { unoptimized: true },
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
