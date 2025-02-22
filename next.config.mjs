/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.externals.push("pino-pretty", "lokijs", "encoding");
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "love-ai-be-production.up.railway.app",
        port: "",
        pathname: "/api/file-upload/*",
      },
    ],
  },
};

export default nextConfig;
