import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Dev: usa `npm run dev` (webpack + limite RAM). Build: Turbopack por defecto en Next 16. */
  outputFileTracingRoot: path.join(__dirname, "./"),
};

export default nextConfig;
