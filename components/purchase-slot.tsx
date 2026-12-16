import { formatPrice, type Product } from "@/lib/products"

/**
 * Price and a future purchase action live here.
 * Nothing renders until a product is priced, stocked, and marked purchasable.
 */
export function PurchaseSlot({ product }: { product: Product }) {
  if (!product.purchasable || product.price == null || product.inventory === 0) {
    return null
  }

  return (
    <p className="mt-6 text-lg">
      {formatPrice(product.price)}
      {product.inventory != null ? ` · ${product.inventory} available` : null}
    </p>
  )
}
