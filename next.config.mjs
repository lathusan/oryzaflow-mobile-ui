/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: `npm run build` creates `out/` (deployable to Cloudflare).
  output: "export",
  trailingSlash: true,
};
export default nextConfig;
