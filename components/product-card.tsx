import type { CSSProperties } from "react"
import Link from "next/link"
import { ProductVisual } from "@/components/product-visual"
import { SoldOutStamp } from "@/components/sold-out-stamp"
import { frameClass, isSoldOut, type Frame, type Product } from "@/lib/products"
import { cn } from "@/lib/cn"

const tilts = [-1.6, 1.3, -0.9, 1.8, -1.2]

/** A specimen card: the still life mounted on a notched label, held down with tape. */
export function ProductCard({
  product,
  index,
  className,
  heading = "h3",
  variant = "stack",
  ratio,
}: {
  product: Product
  index: number
  className?: string
  heading?: "h2" | "h3"
  variant?: "stack" | "feature"
  ratio?: Frame
}) {
  const Title = heading
  const number = String(index + 1).padStart(2, "0")
  const frame = frameClass[ratio ?? product.ratio]
  const tilt = { "--tilt": `${tilts[index % tilts.length]}deg` } as CSSProperties
  const soldOut = isSoldOut(product)

  if (variant === "feature") {
    return (
      <article className={cn("rise md:col-span-12", className)}>
        <Link href={`/store/${product.slug}`} className="group relative block" style={tilt}>
          <div className="paper-shadow transition-[rotate,translate] duration-500 ease-soft [rotate:calc(var(--tilt)*0.5)] group-hover:-translate-y-1.5 group-hover:[rotate:0deg]">
            <div className="notched grid bg-forest text-canvas md:grid-cols-12">
              <div className="relative p-3 md:col-span-7 md:flex md:items-center md:p-6">
                <div className="notched-sm relative mx-auto aspect-[4/5] w-full max-w-xl overflow-hidden">
                  <div className="absolute inset-0"><ProductVisual product={product} view="primary" /></div>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-8 p-5 sm:p-8 md:col-span-5 md:gap-10 md:p-12 lg:p-14">
                <p className="eyebrow text-sage">
                  No. {number} · {product.category}
                </p>
                <div>
                  <Title className="font-display text-[clamp(2.3rem,9vw,5.2rem)] leading-[0.9] tracking-[-0.04em]">
                    {product.name}
                  </Title>
                  <p className="mt-6 max-w-sm text-lg leading-relaxed text-canvas/90">{product.description}</p>
                  <p className="eyebrow mt-8 inline-flex items-center gap-3 text-canvas">
                    See the tote
                    <span aria-hidden className="h-px w-10 bg-pink transition-all duration-500 group-hover:w-16" />
                  </p>
                </div>
              </div>
            </div>
          </div>
          <span aria-hidden className="tape absolute -top-3 left-[18%] h-7 w-32 -rotate-6" />
          <span aria-hidden className="tape tape-sage absolute -top-3 right-[14%] h-7 w-24 rotate-3" />
          {soldOut ? <SoldOutStamp className="absolute top-5 right-4 z-10 sm:top-8 sm:right-8" /> : null}
        </Link>
      </article>
    )
  }

  return (
    <article className={cn("rise", className)}>
      <Link href={`/store/${product.slug}`} className="group relative block" style={tilt}>
        <div className="paper-shadow transition-[rotate,translate] duration-500 ease-soft [rotate:var(--tilt)] group-hover:-translate-y-2 group-hover:[rotate:0deg] group-active:-translate-y-1">
          <div className="notched bg-paper p-3 sm:p-4">
            <div className={cn("notched-sm relative overflow-hidden", frame)}>
              <div className="absolute inset-0"><ProductVisual product={product} view="primary" /></div>
            </div>
            <div className="flex items-end justify-between gap-3 px-1 pt-4 pb-2 sm:gap-4 sm:pt-5">
              <div className="min-w-0">
                <p className="eyebrow text-botanical">
                  No. {number} · {product.category}
                </p>
                <Title className="mt-2 font-display text-[clamp(1.7rem,8vw,3rem)] leading-none tracking-[-0.03em] text-ink">
                  {product.name}
                </Title>
              </div>
              <span
                aria-hidden
                className="mb-1 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest text-canvas transition-transform duration-500 ease-soft group-hover:rotate-45 group-hover:bg-pink group-hover:text-ink"
              >
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 12 12 4M6 4h6v6" />
                </svg>
              </span>
            </div>
          </div>
        </div>
        <span aria-hidden className="tape absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3" />
        {soldOut ? <SoldOutStamp className="absolute top-6 right-4 z-10 sm:top-9 sm:right-7" /> : null}
      </Link>
    </article>
  )
}
