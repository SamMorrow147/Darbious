import type { MetadataRoute } from "next"
import { products } from "@/lib/products"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/store", ...products.map((product) => `/store/${product.slug}`)]

  return paths.map((path) => ({
    url: `${site.url}${path}`,
  }))
}
