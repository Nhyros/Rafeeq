import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath:
    process.env.PAGES_BASE_PATH ??
    (process.env.GITHUB_ACTIONS === "true" ? "/Rafeeq" : ""),
};

export default nextConfig;
