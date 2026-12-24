import type { MetadataRoute } from "next"
import { metadata } from "@/lib/seo"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", metadata.metadataBase!).href,
  }
}
