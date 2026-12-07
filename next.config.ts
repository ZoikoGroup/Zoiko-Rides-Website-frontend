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
// next.config.js (CommonJS)
const nextConfig = { output: 'export', images: { unoptimized: true } };
module.exports = nextConfig;

// next.config.mjs
const nextConfig = { output: 'export', images: { unoptimized: true } };
export default nextConfig;