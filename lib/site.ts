/**
 * Set NEXT_PUBLIC_SITE_URL in production so canonical URLs,
 * the sitemap, and Open Graph links use the live domain.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://darbious.com"

export const site = {
  name: "Darbious Apothecary",
  title: "Darbious Apothecary",
  description:
    "Personal care for the little rituals that make us human. Discover Darbious Apothecary, a collection of everyday essentials with a personality of their own.",
  url: rawUrl.replace(/\/$/, ""),
} as const
