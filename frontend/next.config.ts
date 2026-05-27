import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Dev: usa `npm run dev` (webpack + límite RAM). Build: Turbopack por defecto en Next 16. */
  outputFileTracingRoot: path.join(__dirname, "./"),
  // Standalone output para Railway / Docker: bundle autónomo sin node_modules en producción
  output: process.env.NODE_ENV === "production" ? "standalone" : undefined,
};

export default nextConfig;
