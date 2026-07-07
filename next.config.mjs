/** @type {import('next').NextConfig} */
const securityHeaders = [
  // HSTS — only meaningful over HTTPS (Caddy terminates TLS in prod).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  // Puppeteer must not be bundled into the server output — it's a native launcher
  // loaded from node_modules at runtime.
  experimental: { serverComponentsExternalPackages: ["puppeteer"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
