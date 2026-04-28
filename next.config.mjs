/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  serverExternalPackages: ["mongodb", "bcryptjs", "jsonwebtoken"],
};

export default nextConfig;
