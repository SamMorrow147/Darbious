import { ogCard, ogSize } from "@/lib/og"

export const alt = "Care is a creative act. Darbious Apothecary."
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return ogCard({
    eyebrow: "About",
    title: "Care is a creative act.",
  })
}
