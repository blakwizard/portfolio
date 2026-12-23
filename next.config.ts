import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Send the old Vercel address to the real domain, keeping the path.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "ibraheemolasupo.vercel.app" }],
        destination: "https://www.ibraheemolasupo.com/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
