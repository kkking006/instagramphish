/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "www.instagram.com",
      },
    ],
  },
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
