import type { Metadata } from "next"
import { PaperButton } from "@/components/paper-button"
import { PaperMeadow } from "@/components/paper-meadow"

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page hasn’t grown yet.",
}

export default function NotFound() {
  return (
    <section className="relative flex min-h-[92svh] flex-col overflow-hidden bg-forest text-canvas">
      <PaperMeadow
        hills={["botanical", "moss", "forestDeep"]}
        duration={3.2}
        beds={[
          { kind: "sprout", x: 70, h: 62, b: 3, at: [0.15, 1], mobile: { x: 88, h: 34 } },
          { kind: "fern", x: 94, h: 46, b: 3, flip: true, at: [0, 0.8], hideOnMobile: true },
        ]}
      />
      <div className="relative z-10 px-5 pt-28 pb-40 sm:px-8 sm:pt-36 sm:pb-56 lg:px-20 lg:pt-44">
        <p className="eyebrow text-sage">404</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.6rem,11vw,7rem)] leading-[0.88] tracking-[-0.045em] sm:mt-5">
          This page hasn’t <em className="text-pink">grown yet.</em>
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-canvas/85">
          The path you followed isn’t part of the apothecary.
        </p>
        <div className="mt-10 flex flex-wrap gap-5">
          <PaperButton href="/" tone="canvas">
            Home
          </PaperButton>
          <PaperButton href="/store" tone="pink">
            Store
          </PaperButton>
        </div>
      </div>
    </section>
  )
}
