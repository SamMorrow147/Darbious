import Image from "next/image"
import { ProductPlate } from "@/components/product-plate"
import type { Product } from "@/lib/products"
import { cn } from "@/lib/cn"

export function ProductVisual({
  product,
  view = "primary",
  priority = false,
  className,
}: {
  product: Product
  view?: "primary" | "detail"
  priority?: boolean
  className?: string
}) {
  const image = product.images[view === "detail" ? 1 : 0] ?? product.images[0]

  if (!image) {
    return (
      <ProductPlate
        slug={product.slug}
        view={view}
        priority={priority}
        className={className}
      />
    )
  }

  const solo = product.images.length < 2

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 46vw, 100vw"
        className={cn(
          "object-cover",
          view === "detail" && solo && "scale-110 object-[center_30%]",
        )}
      />
    </div>
  )
}
