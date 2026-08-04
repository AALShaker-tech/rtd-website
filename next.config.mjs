/** @type {import('next').NextConfig} */

// The corporate site is informational; the transactional/machine-readable
// surface lives on the concierge platform. The homepage Link header (RFC 8288)
// points agents there for API discovery.
const CONCIERGE = (process.env.NEXT_PUBLIC_CONCIERGE_URL || "https://concierge.rtd.sa").replace(/\/+$/, "");

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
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
