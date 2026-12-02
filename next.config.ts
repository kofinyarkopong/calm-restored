import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/patient-experiences", destination: "/patient-reviews", permanent: true }];
  },
  images: {
    // Photos uploaded through the website editor (Sanity)
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" }],
  },
};

export default nextConfig;
