/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // 301s from the old Durable slugs so existing links and SEO carry over.
  async redirects() {
    return [
      { source: "/vvip", destination: "/executive", permanent: true },
      { source: "/new-page-2-2-2", destination: "/trips", permanent: true },
      { source: "/new-page-2", destination: "/royal", permanent: true },
      { source: "/sim-vip", destination: "/classic", permanent: true },
      { source: "/new-page", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
