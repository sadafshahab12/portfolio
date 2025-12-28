import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
        port: "",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337", // include the port if using a custom port
      },
    ],
  },
};

export default nextConfig;
