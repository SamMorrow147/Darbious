import { ogCard, ogSize } from "@/lib/og"

export const alt = "Darbious Apothecary. Make the everyday extraordinary."
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return ogCard({
    eyebrow: "Apothecary",
    title: "Make the everyday extraordinary.",
  })
}
