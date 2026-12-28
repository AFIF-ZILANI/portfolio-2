import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Prisma Compute runs the standalone server.js artifact, not `next start`.
    output: "standalone",
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
            {
                protocol: "https",
                hostname: "picsum.photos",
            },
            {
                // Blog cover and OG images uploaded from the admin panel.
                protocol: "https",
                hostname: "res.cloudinary.com",
            },
        ],
    },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "X-Frame-Options", value: "SAMEORIGIN" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=()",
                    },
                ],
            },
        ];
    },
    experimental: {
        // Four small stylesheets held up the first paint on phones by about half a second.
        inlineCss: true,
        // Cover screenshots blow past the 1MB Server Action default.
        serverActions: { bodySizeLimit: "8mb" },
    },
};

export default nextConfig;
