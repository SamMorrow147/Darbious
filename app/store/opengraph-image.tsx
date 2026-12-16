import { ogCard, ogSize } from "@/lib/og"

export const alt = "The Apothecary. Darbious."
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return ogCard({
    eyebrow: "Store",
    title: "The Apothecary.",
  })
}
