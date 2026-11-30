import type { NextConfig } from "next";

// Deliberately not disallowed in robots.txt: crawlers must fetch these pages to see the noindex.
const privatePages = [
  "/concept",
  "/concept.html",
  "/concept-assets/:path*",
  "/business-plan",
  "/business-plan.html",
];

const nextConfig: NextConfig = {
  async headers() {
    return privatePages.map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
  async rewrites() {
    return [
      {
        source: "/concept",
        destination: "/concept.html",
      },
      {
        source: "/business-plan",
        destination: "/business-plan.html",
      },
    ];
  },
  turbopack: {
    root: ".",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.unixpadel.com",
      },
    ],
  },
};

export default nextConfig;
