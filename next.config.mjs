/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "99supports.com" }],
        destination: "https://www.99supports.com/:path*",
        permanent: true
      }
    ];
  }
};

export default nextConfig;

