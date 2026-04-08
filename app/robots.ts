import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/packages", "/instructors", "/book"],
        disallow: ["/dashboard", "/api", "/_next"],
      },
    ],
    sitemap: "https://apexdriveacademy.com/sitemap.xml",
  };
}
