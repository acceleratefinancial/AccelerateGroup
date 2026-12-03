import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: ["/cc-connection-test", "/update", "/login", "/logout"],
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
