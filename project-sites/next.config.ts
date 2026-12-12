import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  trailingSlash: false,
  typescript: { ignoreBuildErrors: true },
  
  async redirects() {
    return [
      {
        source: "/benchmarks",
        has: [{ type: "host", value: "osa.rounakneema.in" }],
        destination: "https://osa.rounakneema.in/architecture#benchmarks",
        permanent: true,
      },
      {
        source: "/intelligence",
        has: [{ type: "host", value: "axiom-os.rounakneema.in" }],
        destination: "https://axiomos.rounakneema.in/architecture#intelligence",
        permanent: true,
      },
      {
        source: "/intelligence",
        has: [{ type: "host", value: "axiomos.rounakneema.in" }],
        destination: "https://axiomos.rounakneema.in/architecture#intelligence",
        permanent: true,
      },
      {
        source: "/sitemap.xml",
        has: [{ type: "host", value: "www.revealr.rounakneema.in" }],
        destination: "https://revealr.rounakneema.in/sitemap.xml",
        permanent: true,
      },
      {
        source: "/sitemap.xml",
        has: [{ type: "host", value: "axiom-os.rounakneema.in" }],
        destination: "https://axiomos.rounakneema.in/sitemap.xml",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)\\.txt",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" }
        ]
      },
      {
        source: "/ai/(.*)\\.txt",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" }
        ]
      },
      {
        source: "/(.*)\\.json",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" }
        ]
      }
    ];
  },
  devIndicators: {
    position: 'bottom-right',
  },
};

export default nextConfig;


