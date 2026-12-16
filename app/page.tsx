import type { Metadata } from "next"
import { GardenScroll } from "@/components/garden-scroll"
import { Marquee } from "@/components/marquee"
import { PaperButton } from "@/components/paper-button"
import { ink } from "@/components/paper/ink"
import { PaperEdge } from "@/components/paper/scenery"
import { defaultPlanters, Planters } from "@/components/planters"
import { ProductCard } from "@/components/product-card"
import { products, type ProductSlug } from "@/lib/products"

export const metadata: Metadata = {
  title: { absolute: "Darbious Apothecary" },
  description:
    "Personal care for the little rituals that make us human. Discover Darbious Apothecary, a collection of everyday essentials with a personality of their own.",
  alternates: { canonical: "/" },
}

const placement: Record<ProductSlug, string> = {
  "hair-care": "md:col-span-5 md:col-start-2",
  "healing-ointment": "md:col-span-5 md:col-start-8 md:mt-28",
  "hand-body-wash": "md:col-span-5 md:col-start-1 md:-mt-10",
  "cooking-oil": "md:col-span-6 md:col-start-7 md:mt-16",
  "signature-tote": "md:col-span-12",
}

export default function HomePage() {
  return (
    <>
      <GardenScroll />

      <section className="relative z-10 overflow-x-clip bg-sage text-ink">
        <PaperEdge color={ink.sage} />
        <div className="mx-auto max-w-[1500px] px-5 pt-14 pb-20 sm:px-8 md:pt-24 md:pb-36 lg:px-14">
          <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
            <div className="md:col-span-7">
              <p className="eyebrow text-forest">The collection</p>
              <h2 className="mt-4 font-display text-[clamp(2.35rem,10vw,6rem)] leading-[0.9] tracking-[-0.04em] md:mt-5">
                Everyday essentials, <em className="text-white">with a personality</em> of their own.
              </h2>
            </div>
            <div className="relative md:col-span-4 md:col-start-9">
              <div className="paper-shadow rotate-2">
                <div className="notched bg-paper p-6">
                  <p className="text-lg leading-relaxed">
                    The current collection is sold out. This is only the beginning — new batches are growing.
                  </p>
                </div>
              </div>
              <span aria-hidden className="tape absolute -top-3 left-6 h-6 w-20 -rotate-6" />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:mt-20 md:grid-cols-12 md:gap-y-20">
            {products.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                index={index}
                heading="h3"
                variant={product.slug === "signature-tote" ? "feature" : "stack"}
                className={placement[product.slug]}
              />
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      <section className="relative z-0 overflow-hidden bg-forest text-canvas">
        <div className="mx-auto grid max-w-[1500px] items-end gap-10 px-5 pt-24 sm:px-8 md:grid-cols-12 md:gap-12 md:pt-40 lg:px-14">
          <div className="pb-6 md:col-span-5 md:pb-32">
            <p className="eyebrow text-sage">The apothecary garden</p>
            <h2 className="mt-4 font-display text-[clamp(2.35rem,10vw,5.6rem)] leading-[0.9] tracking-[-0.04em] md:mt-5">
              A little care goes <em className="text-pink">a long way.</em>
            </h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-canvas/85">
              Made for the small rituals: the morning wash, the evening wind-down, the minute you keep for yourself.
            </p>
            <div className="mt-9 flex flex-wrap gap-5">
              <PaperButton href="/store" tone="canvas">
                Visit the store
              </PaperButton>
              <PaperButton href="/about" tone="pink">
                Our story
              </PaperButton>
            </div>
          </div>
          <div className="relative md:col-span-7">
            <Planters items={defaultPlanters} className="pb-0" />
            <div aria-hidden className="h-6 bg-forest-deep" />
          </div>
        </div>
      </section>
    </>
  )
}
