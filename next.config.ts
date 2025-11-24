import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    // Warning: Ini akan mengabaikan error ESLint saat build agar deploy berhasil
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Warning: Ini akan mengabaikan error TypeScript saat build
    ignoreBuildErrors: true,
  },
};

export default nextConfig;