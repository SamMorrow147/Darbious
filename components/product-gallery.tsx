"use client"

import { useState } from "react"
import { ProductVisual } from "@/components/product-visual"
import { SoldOutStamp } from "@/components/sold-out-stamp"
import { isSoldOut, type Product } from "@/lib/products"
import { cn } from "@/lib/cn"

export function ProductGallery({ product }: { product: Product }) {
  const [pinned, setPinned] = useState(false)
  const [hovering, setHovering] = useState(false)
  const alt = pinned || hovering

  return (
    <div>
      <div className="group relative">
        <div className="paper-shadow -rotate-1 transition-[rotate] duration-500 ease-soft group-hover:rotate-0">
          <div className="notched bg-paper p-3 sm:p-4">
            <div
              className="notched-sm relative aspect-[4/5] overflow-hidden bg-botanical sm:aspect-[5/6]"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovering(true)
              }}
              onPointerLeave={() => setHovering(false)}
            >
              <div className={cn("absolute inset-0 transition-opacity duration-500", alt ? "opacity-0" : "opacity-100")}>
                <ProductVisual product={product} view="primary" priority />
              </div>
              <div className={cn("absolute inset-0 transition-opacity duration-500", alt ? "opacity-100" : "opacity-0")}>
                <ProductVisual product={product} view="detail" />
              </div>
            </div>
          </div>
        </div>
        <span aria-hidden className="tape absolute -top-3 left-4 h-7 w-24 -rotate-6 sm:left-12 sm:w-28" />
        <span aria-hidden className="tape tape-sage absolute -top-3 right-4 h-7 w-16 rotate-6 sm:right-14 sm:w-20" />
        {isSoldOut(product) ? <SoldOutStamp className="absolute top-6 right-3 z-10 sm:top-10 sm:right-8" /> : null}
      </div>
      <button
        type="button"
        aria-pressed={pinned}
        onClick={() => setPinned((value) => !value)}
        className="group paper-shadow-sm mt-8 inline-flex"
      >
        <span className="notched-sm eyebrow inline-flex min-h-11 items-center bg-forest px-5 text-canvas transition-colors group-hover:bg-pink group-hover:text-ink">
          {pinned ? "Show the first view" : "Show another view"}
        </span>
      </button>
    </div>
  )
}
