import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      // The page uses the British spelling; send the American spelling there too.
      {
        source: "/help-center",
        destination: "/help-centre",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
