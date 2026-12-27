/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // scrap-buzz.com is the site's one address; www sends people there
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.scrap-buzz.com" }],
        destination: "https://scrap-buzz.com/:path*",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
