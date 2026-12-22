import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: isProd
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${siteConfig.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
