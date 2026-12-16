import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ink } from "@/components/paper/ink"
import { PaperEdge } from "@/components/paper/scenery"
import { ProductCard } from "@/components/product-card"
import { ProductGallery } from "@/components/product-gallery"
import { PurchaseSlot } from "@/components/purchase-slot"
import {
  availabilityLabel,
  availabilityMessage,
  getProduct,
  products,
  relatedProducts,
} from "@/lib/products"

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata(props: PageProps<"/store/[slug]">): Promise<Metadata> {
  const { slug } = await props.params
  const product = getProduct(slug)
  if (!product) return { title: "Not found" }

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/store/${product.slug}` },
  }
}

export default async function ProductPage(props: PageProps<"/store/[slug]">) {
  const { slug } = await props.params
  const product = getProduct(slug)
  if (!product) notFound()

  const related = relatedProducts(product.slug)
  const number = String(products.findIndex((entry) => entry.slug === product.slug) + 1).padStart(2, "0")

  return (
    <article className="text-ink">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 pt-28 pb-16 sm:gap-14 sm:px-8 sm:pt-32 sm:pb-24 lg:grid-cols-12 lg:px-14 lg:pt-40 lg:pb-32">
        <div className="lg:col-span-7">
          <ProductGallery product={product} />
        </div>
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <div className="paper-shadow rotate-1">
            <div className="notched bg-paper p-4 sm:p-9">
              <div className="border border-dashed border-botanical/40 p-4 sm:p-8">
                <nav aria-label="Breadcrumb">
                  <ol className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-botanical">
                    <li>
                      <Link href="/store" className="underline decoration-transparent underline-offset-4 hover:decoration-pink">
                        Store
                      </Link>
                    </li>
                    <li aria-hidden>/</li>
                    <li aria-current="page" className="text-ink">
                      {product.name}
                    </li>
                  </ol>
                </nav>
                <p className="eyebrow mt-8 text-botanical">
                  No. {number} · {product.category}
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.5rem,11vw,5.6rem)] leading-[0.9] tracking-[-0.045em]">
                  {product.name}
                </h1>
                <p className="mt-7 max-w-md text-lg leading-relaxed">{product.description}</p>
                <div className="mt-9 border-t border-dashed border-ink/20 pt-7">
                  <p className="eyebrow text-botanical">Availability</p>
                  <p className="mt-3 font-display text-4xl leading-none tracking-[-0.04em] text-pink-deep sm:text-5xl">
                    {availabilityLabel(product)}
                  </p>
                  <p className="mt-4 max-w-sm text-lg leading-relaxed">{availabilityMessage(product)}</p>
                  <PurchaseSlot product={product} />
                </div>
                {product.specs.length > 0 ? (
                  <dl className="mt-9 grid gap-4 border-t border-dashed border-ink/20 pt-7">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-6">
                        <dt className="eyebrow text-botanical">{spec.label}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="relative z-10 bg-sage">
        <PaperEdge color={ink.sage} variant={0} />
        <div className="mx-auto max-w-[1500px] px-5 pt-14 pb-28 sm:px-8 lg:px-14">
          <h2 className="font-display text-[clamp(2.4rem,4vw,4rem)] leading-none tracking-[-0.03em]">
            Also in the <em className="text-pink-deep">apothecary</em>
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:mt-14 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard
                key={item.slug}
                product={item}
                index={products.findIndex((entry) => entry.slug === item.slug)}
                heading="h3"
              />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
