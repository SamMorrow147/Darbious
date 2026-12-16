import type { Metadata } from "next"
import { PaperMeadow } from "@/components/paper-meadow"
import { ink } from "@/components/paper/ink"
import { PaperEdge } from "@/components/paper/scenery"
import { ProductCard } from "@/components/product-card"
import { products, type ProductSlug } from "@/lib/products"

export const metadata: Metadata = {
  title: "The Apothecary",
  description:
    "A collection of personal essentials for the rituals, routines, and little moments in between.",
  alternates: { canonical: "/store" },
}

const placement: Record<ProductSlug, string> = {
  "hair-care": "md:col-span-5",
  "healing-ointment": "md:col-span-6 md:col-start-7 md:mt-20",
  "hand-body-wash": "md:col-span-6 md:-mt-6",
  "cooking-oil": "md:col-span-5 md:col-start-8 md:mt-16",
  "signature-tote": "md:col-span-12",
}

export default function StorePage() {
  return (
    <div className="text-ink">
      <section className="relative min-h-[78svh] overflow-hidden bg-canvas">
        <PaperMeadow
          hills={["sage", "moss", "sage"]}
          beds={[
            { kind: "tulip", x: 62, h: 64, b: 3, mobile: { x: 72, h: 32 } },
            { kind: "daisy", x: 75, h: 54, b: 4, tone: "blush", mobile: { x: 86, h: 26 } },
            { kind: "foxglove", x: 87, h: 80, b: 3, mobile: { x: 98, h: 36 } },
            { kind: "fern", x: 99, h: 52, b: 3, flip: true, hideOnMobile: true },
          ]}
        />
        <div className="relative z-10 px-5 pt-28 pb-36 sm:px-8 sm:pt-36 sm:pb-48 lg:px-20 lg:pt-44">
          <p className="eyebrow hero-in text-botanical">Store</p>
          <h1 className="hero-in mt-4 max-w-4xl font-display text-[clamp(2.7rem,12vw,7.4rem)] leading-[0.88] tracking-[-0.045em] [animation-delay:.1s] sm:mt-5">
            The <em className="text-pink-deep">Apothecary.</em>
          </h1>
          <p className="hero-in mt-8 max-w-md text-lg leading-relaxed [animation-delay:.2s]">
            A collection of personal essentials for the rituals, routines, and little moments in between.
          </p>
          <p className="hero-in mt-6 inline-block [animation-delay:.3s]">
            <span className="paper-shadow-sm inline-block max-w-full -rotate-2">
              <span className="ticket inline-block max-w-full bg-pink px-4 py-3 text-center text-[0.66rem] leading-snug font-semibold tracking-[0.14em] text-ink uppercase">
                The current collection is sold out
              </span>
            </span>
          </p>
        </div>
      </section>
      <section className="relative z-10 overflow-x-clip bg-sage">
        <PaperEdge color={ink.sage} variant={0} />
        <div className="mx-auto max-w-[1500px] px-5 pt-14 pb-24 sm:px-8 sm:pt-16 sm:pb-32 lg:px-14">
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12 md:gap-y-20">
            {products.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                index={index}
                heading="h2"
                variant={product.slug === "signature-tote" ? "feature" : "stack"}
                className={placement[product.slug]}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
