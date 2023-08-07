/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  redirects: [
    {
      source: "/",
      destination: "/of-welcome",
      permanent: false,
    },
  ],
};

module.exports = nextConfig;
