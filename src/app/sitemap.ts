import type { MetadataRoute } from "next";
import { publishedPaths } from "@/lib/publishedPages";
import { siteOrigin } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return publishedPaths.map((path) => ({ url: new URL(path, siteOrigin).toString() }));
}
