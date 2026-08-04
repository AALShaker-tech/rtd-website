/** @type {import('next').NextConfig} */

// The corporate site is informational; the transactional/machine-readable
// surface lives on the concierge platform. The homepage Link header (RFC 8288)
// points agents there for API discovery.
const CONCIERGE = (process.env.NEXT_PUBLIC_CONCIERGE_URL || "https://concierge.rtd.sa").replace(/\/+$/, "");

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // 301s from the old Durable slugs so existing links and SEO carry over.
  async redirects() {
    return [
      { source: "/vvip", destination: "/executive", permanent: true },
      { source: "/new-page-2-2-2", destination: "/book", permanent: true },
      { source: "/new-page-2", destination: "/royal", permanent: true },
      { source: "/sim-vip", destination: "/classic", permanent: true },
      { source: "/new-page", destination: "/about", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              `<${CONCIERGE}/.well-known/api-catalog>; rel="api-catalog", ` +
              `<${CONCIERGE}/openapi.json>; rel="service-desc"; type="application/openapi+json", ` +
              `<${CONCIERGE}/docs/api>; rel="service-doc"; type="text/markdown"`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
