import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    optimizePackageImports: ['@supabase/supabase-js'],
  },
  // Empty turbopack config to silence the warning and use Turbopack by default
  turbopack: {},
};


export default nextConfig;
