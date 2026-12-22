import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  outputFileTracingRoot: process.cwd(),
  images: { unoptimized: true },
  reactStrictMode: true,
  agentRules: false,
  // The GSoC guide moved into the Academy. Keep every old link working.
  redirects: async () => {
    const guide = "/academy/programs/google-summer-of-code/";
    return [
      { source: "/gsoc", destination: guide, permanent: true },
      { source: "/gsoc/2027", destination: guide, permanent: true },
      {
        source: "/gsoc/2027/:path+",
        destination: `${guide}:path+/`,
        permanent: true,
      },
    ];
  },
};

export default config;
