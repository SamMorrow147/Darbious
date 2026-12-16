import type { CSSProperties } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import { PaperButton } from "@/components/paper-button"
import { PaperMeadow } from "@/components/paper-meadow"
import { ink } from "@/components/paper/ink"
import { PaperEdge, PaperSun } from "@/components/paper/scenery"
import { ProductPlate } from "@/components/product-plate"
import { Wordmark } from "@/components/wordmark"

export const metadata: Metadata = {
  title: "About",
  description:
    "Darbious Apothecary is an independent personal care and lifestyle brand inspired by nature, individuality, and the beauty found in everyday rituals.",
  alternates: { canonical: "/about" },
}

const palette = [
  { name: "Deep Forest", hex: "#233C2D", swatch: "bg-forest", ink: "text-canvas", tilt: -7 },
  { name: "Botanical", hex: "#52664A", swatch: "bg-botanical", ink: "text-canvas", tilt: -3 },
  { name: "Soft Sage", hex: "#ABB69A", swatch: "bg-sage", ink: "text-ink", tilt: 1 },
  { name: "Canvas", hex: "#F3EFE5", swatch: "bg-canvas", ink: "text-ink", tilt: 4 },
  { name: "Baby Pink", hex: "#F5A9C8", swatch: "bg-pink", ink: "text-ink", tilt: 8 },
]

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[92svh] flex-col overflow-hidden bg-forest text-canvas">
        <PaperMeadow
          hills={["botanical", "moss", "forestDeep"]}
          beds={[
            { kind: "fern", x: 8, h: 50, b: 3, mobile: { x: 6, h: 28 } },
            { kind: "foxglove", x: 70, h: 78, b: 3, mobile: { x: 90, h: 36 } },
            { kind: "poppy", x: 84, h: 60, b: 4, mobile: { x: 104, h: 28 } },
            { kind: "daisy", x: 95, h: 46, b: 3, flip: true, hideOnMobile: true },
          ]}
        >
          <div className="absolute top-[8%] right-[-12%] w-24 md:top-[12%] md:right-[7%] md:w-[clamp(100px,12vw,180px)]">
            <PaperSun className="w-full" />
          </div>
        </PaperMeadow>
        <div className="relative z-10 px-5 pt-28 pb-28 sm:px-8 sm:pt-36 sm:pb-36 lg:px-20 lg:pt-44">
          <p className="eyebrow hero-in text-sage">About Darbious</p>
          <h1 className="hero-in mt-4 max-w-5xl font-display text-[clamp(2.6rem,12vw,8rem)] leading-[0.88] tracking-[-0.045em] [animation-delay:.12s] sm:mt-6">
            Care is a <br />
            <em className="text-pink">creative act.</em>
          </h1>
        </div>
      </section>

      <section className="relative z-10 bg-canvas text-ink">
        <PaperEdge color={ink.canvas} variant={2} />
        <div className="mx-auto max-w-[1500px] px-5 py-20 sm:px-8 md:py-28 lg:px-14">
          <p className="rise max-w-4xl font-display text-[clamp(1.55rem,6.2vw,3.2rem)] leading-[1.25] tracking-[-0.025em]">
            Darbious Apothecary is an independent personal care and lifestyle brand inspired by nature,
            individuality, and the beauty found in everyday rituals.
          </p>
        </div>

        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 pb-24 sm:px-8 md:grid-cols-12 md:gap-8 lg:px-14">
          <figure className="rise relative md:col-span-7">
            <div className="paper-shadow -rotate-1">
              <div className="notched relative grid min-h-[260px] place-items-center overflow-hidden bg-forest p-8 sm:min-h-[420px] sm:p-10 md:min-h-[600px]">
                <div aria-hidden className="absolute top-[8%] right-[6%] w-40 opacity-80">
                  <PaperSun className="w-full" />
                </div>
                <Wordmark title="The Darbious logotype" className="relative h-auto w-[min(100%,500px)] -rotate-3 text-pink" />
              </div>
            </div>
            <span aria-hidden className="tape absolute -top-3 left-10 h-7 w-28 -rotate-6" />
            <figcaption className="eyebrow mt-5 text-botanical">Fig. 1 — The mark</figcaption>
          </figure>
          <figure className="rise relative md:col-span-5 md:mt-24">
            <div className="paper-shadow rotate-2">
              <div className="notched bg-paper p-3">
                <div className="notched-sm relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="/products/healing-ointment.jpg"
                    alt="An open amber jar of Darbious healing ointment with the lid resting beside it."
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <span aria-hidden className="tape tape-sage absolute -top-3 right-12 h-7 w-24 rotate-3" />
            <figcaption className="eyebrow mt-5 text-botanical">Fig. 2 — The vessel</figcaption>
          </figure>
        </div>
      </section>

      <section className="relative z-10 bg-sage text-ink">
        <PaperEdge color={ink.sage} variant={0} />
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28 lg:px-14">
          <div className="rise paper-shadow -rotate-1">
            <div className="notched bg-paper p-8 md:p-10">
              <p className="text-lg leading-relaxed">
                We believe the things we surround ourselves with should feel personal. From the products we reach
                for each morning to the objects we carry throughout the day, even the smallest details can bring a
                little joy into our lives.
              </p>
            </div>
          </div>
          <div className="rise paper-shadow rotate-1 md:mt-24">
            <div className="notched bg-forest p-8 text-canvas md:p-10">
              <p className="font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1] tracking-[-0.02em]">
                Darbious is an exploration of that idea. A meeting of creativity, care, and curiosity.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1500px] px-5 pb-28 sm:px-8 lg:px-14">
          <h2 className="eyebrow text-forest">Color, considered</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 md:mt-10 md:flex md:flex-nowrap md:justify-start md:gap-0">
            {palette.map((color) => (
              <li
                key={color.hex}
                className="group w-full transition-[rotate,translate] duration-500 ease-soft [rotate:calc(var(--tilt)*0.35)] hover:z-10 hover:-translate-y-2 hover:[rotate:0deg] md:-mx-3 md:w-1/5 md:hover:-translate-y-4 md:[rotate:var(--tilt)]"
                style={{ "--tilt": `${color.tilt}deg` } as CSSProperties}
              >
                <div className="paper-shadow">
                  <div className="notched bg-paper p-3 pb-5">
                    <div className={`aspect-[4/5] ${color.swatch}`} />
                    <p className="mt-4 font-display text-2xl leading-none tracking-[-0.02em]">{color.name}</p>
                    <p className="eyebrow mt-2 text-botanical">{color.hex}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative z-10 bg-forest text-canvas">
        <PaperEdge color={ink.forest} variant={1} />
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28 lg:px-14">
          <figure className="rise relative">
            <div className="paper-shadow -rotate-[1.5deg]">
              <div className="notched bg-canvas p-3">
                <div className="notched-sm relative aspect-[5/4] overflow-hidden">
                  <ProductPlate slug="hair-care" view="detail" />
                </div>
              </div>
            </div>
            <figcaption className="eyebrow mt-5 text-sage">Fig. 3 — Botanicals</figcaption>
          </figure>
          <figure className="rise relative">
            <div className="paper-shadow rotate-[1.5deg]">
              <div className="notched bg-canvas p-3">
                <div className="notched-sm relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="/products/signature-tote.jpg"
                    alt="A natural canvas tote with a pink spray-painted Darbious wordmark and Apothecary in green underneath."
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <figcaption className="eyebrow mt-5 text-sage">Fig. 4 — Spray and type</figcaption>
          </figure>
        </div>
        <div className="mx-auto max-w-[1500px] px-5 pt-8 pb-36 sm:px-8 lg:px-14">
          <p className="max-w-5xl font-display text-[clamp(2.2rem,10vw,6rem)] leading-[0.92] tracking-[-0.04em]">
            A little unexpected.
            <br />
            <em className="text-pink">A little expressive.</em>
            <br />
            Entirely Darbious.
          </p>
          <div className="mt-12">
            <PaperButton href="/store" tone="canvas">
              Visit the apothecary
            </PaperButton>
          </div>
        </div>
      </section>
    </>
  )
}
