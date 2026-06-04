import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const repoName = "fitness-site";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGithubActions ? `/${repoName}` : "",
  assetPrefix: isGithubActions ? `/${repoName}/` : undefined,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "share.api.2gis.ru",
      },
      {
        protocol: "https",
        hostname: "ams2-cdn.2gis.com",
      },
      {
        protocol: "https",
        hostname: "cachizer1.2gis.com",
      },
      {
        protocol: "https",
        hostname: "cachizer2.2gis.com",
      },
      {
        protocol: "https",
        hostname: "cachizer3.2gis.com",
      },
    ],
  },
};

export default nextConfig;
