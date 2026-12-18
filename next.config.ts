import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/studio/index.html" },
        { source: "/quote.html", destination: "/studio/quote.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        {key:"X-Content-Type-Options",value:"nosniff"},
        {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
        {key:"X-Frame-Options",value:"SAMEORIGIN"},
        {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}
      ],
    }];
  },
};
export default config;
