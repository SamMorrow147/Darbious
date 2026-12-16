export type Availability = "sold-out" | "in-stock" | "coming-soon"

export type Money = {
  amount: number
  currency: "USD"
}

export type ProductImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type ProductSlug =
  | "hair-care"
  | "healing-ointment"
  | "hand-body-wash"
  | "cooking-oil"
  | "signature-tote"

export type Frame = "tall" | "square" | "landscape" | "cinema"

export type Product = {
  slug: ProductSlug
  name: string
  category: string
  description: string
  availability: Availability
  /** Null until a price is published. */
  price: Money | null
  /** Null until inventory is tracked. Zero means none on hand. */
  inventory: number | null
  /** Purchase controls stay hidden while this is false. */
  purchasable: boolean
  /**
   * Photography replaces the illustrated plate when present.
   * The second image is the alternate hover view.
   */
  images: ProductImage[]
  /** Future details such as size or ingredients. */
  specs: { label: string; value: string }[]
  ratio: Frame
}

const soldOut = {
  availability: "sold-out" as const,
  price: null,
  inventory: 0,
  purchasable: false,
  images: [] as ProductImage[],
  specs: [] as Product["specs"],
}

export const products: Product[] = [
  {
    ...soldOut,
    slug: "hair-care",
    name: "Hair Oil",
    category: "Hair",
    description:
      "A little love for your locks. An everyday essential for making time for yourself, from root to tip.",
    images: [
      {
        src: "/products/hair-oil.jpg",
        alt: "Two cobalt dropper bottles of Darbious hair oil, one with the mint wordmark and one with a lilac label reading Hair Oil.",
        width: 1018,
        height: 1024,
      },
    ],
    ratio: "square",
  },
  {
    ...soldOut,
    slug: "healing-ointment",
    name: "Healing Ointment",
    category: "Skin",
    description:
      "A small companion for everyday skin care. Made for those moments when your skin deserves a little extra attention.",
    images: [
      {
        src: "/products/healing-ointment.jpg",
        alt: "An open amber jar of white healing ointment, with a black lid leaning against it and the purple Darbious wordmark on the lid.",
        width: 819,
        height: 1024,
      },
    ],
    ratio: "tall",
  },
  {
    ...soldOut,
    slug: "hand-body-wash",
    name: "Hand/Body Wash",
    category: "Wash",
    description:
      "A little care in every wash. One bottle for hands and body — an everyday ritual worth looking forward to.",
    images: [
      {
        src: "/products/hand-body-wash.jpg",
        alt: "Two olive glass pump bottles of Darbious hand and body wash, one in front with a light blue wordmark and a Hand/Body Wash label.",
        width: 819,
        height: 1024,
      },
    ],
    ratio: "tall",
  },
  {
    ...soldOut,
    slug: "cooking-oil",
    name: "Cooking Oil",
    category: "Kitchen",
    description:
      "A golden pour for the everyday table. Cooking oil bottled with the Darbious mark, for the meals you actually cook.",
    images: [
      {
        src: "/products/cooking-oil.jpg",
        alt: "Two glass bottles of golden Darbious cooking oil, one with the pink wordmark and one labeled Cooking Oil.",
        width: 819,
        height: 1024,
      },
    ],
    ratio: "tall",
  },
  {
    ...soldOut,
    slug: "signature-tote",
    name: "Signature Tote",
    category: "Carry",
    description:
      "Carry a little Darbious wherever you go. A natural canvas tote featuring our signature typography and expressive pink spray-painted finish.",
    images: [
      {
        src: "/products/signature-tote.jpg",
        alt: "A natural canvas tote with a pink spray-painted Darbious wordmark and Apothecary in green underneath.",
        width: 819,
        height: 1024,
      },
    ],
    ratio: "tall",
  },
]

export const frameClass: Record<Frame, string> = {
  tall: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[5/4]",
  cinema: "aspect-[16/9]",
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function relatedProducts(slug: string) {
  return products.filter((product) => product.slug !== slug)
}

export function formatPrice(price: Money) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: price.currency,
  }).format(price.amount)
}

export function isSoldOut(product: Product) {
  return product.availability === "sold-out" || product.inventory === 0
}

export function availabilityLabel(product: Product) {
  if (product.availability === "coming-soon") return "Soon"
  if (isSoldOut(product)) return "Sold out"
  return "Available"
}

export function availabilityMessage(product: Product) {
  if (product.availability === "coming-soon") return "Arriving soon."
  if (isSoldOut(product)) return "Currently sold out. This is only the beginning."
  return "Available now."
}
