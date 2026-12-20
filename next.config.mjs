/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a build be verified in a separate folder without touching a running dev server's .next cache.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // Images and fonts in /public rarely change; let browsers cache them for a month.
        source: "/:file(.*\\.(?:png|webp|jpg|jpeg|svg|ico))",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
