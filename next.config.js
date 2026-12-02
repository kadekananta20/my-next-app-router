/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "static.nike.com",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "google.com",
                pathname: "/**",
            },
        ],
    },
};

module.exports = nextConfig;
