import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/studio/index.html" },
        { source: "/:page(services|trades|service-areas|about|pricing|samples|faq|get-quote|concrete-cost-calculator)", destination: "/studio/:page.html" },
        { source: "/services/:slug([a-z-]+)", destination: "/studio/services/:slug.html" },
        { source: "/trades/:slug([a-z-]+)", destination: "/studio/trades/:slug.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    // Send the old Vercel address to the real domain so search engines keep one copy.
    return [{ source: "/quote.html", destination: "/get-quote", permanent: false }, { source: "/studio/quote.html", destination: "/get-quote", permanent: false }, { source: "/:path*", has: [{ type: "host", value: "quick-takeoff.vercel.app" }], destination: "https://quicktakeoff.com.au/:path*", permanent: true }];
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
