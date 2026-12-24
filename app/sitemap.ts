import type { MetadataRoute } from "next"
import { services } from "@/lib/services"
import { metadata } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...services.map((s) => `/services/${s.slug}`),
    "/privacy",
    "/terms",
  ]
  return paths.map((p) => ({ url: new URL(p, metadata.metadataBase!).href }))
}
