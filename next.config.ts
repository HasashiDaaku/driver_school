import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 
   * Production Security Hardening
   * Disables 'X-Powered-By' header to hide the tech stack (Information Disclosure mitigation).
   */
  poweredByHeader: false,

  /*
   * Enforces React Strict Mode for detecting side-effects and bugs during development.
   */
  reactStrictMode: true,

  /**
   * Production Security Hardening — HTTP Headers
   * Implements mandatory security directives to prevent common web attacks.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
