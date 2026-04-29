/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  experimental: {
    serverComponentsExternalPackages: ["mongodb", "bcryptjs", "jsonwebtoken"],
  },
};

export default nextConfig;
