import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  headers: () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        // Nothing here needs a camera, microphone or location. The copy buttons need the clipboard.
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=(), clipboard-write=(self)",
        },
      ],
    },
  ],
};

export default config;
