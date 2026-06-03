/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { serverComponentsExternalPackages: ["yahoo-finance2"] },
  // Emits a minimal self-contained server at .next/standalone for Docker / VPS.
  // Ignored by Vercel (which has its own build target), so it's safe everywhere.
  output: "standalone",
};
export default nextConfig;
