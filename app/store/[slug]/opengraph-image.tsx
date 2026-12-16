import { ogCard, ogSize } from "@/lib/og"
import { getProduct } from "@/lib/products"

export const alt = "Sold out. Darbious Apothecary."
export const size = ogSize
export const contentType = "image/png"

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)

  return ogCard({
    eyebrow: product?.category ?? "Apothecary",
    title: product?.name ?? "Darbious",
    detail: "Sold out",
  })
}
