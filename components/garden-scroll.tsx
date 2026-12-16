"use client"

import { useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode, type RefObject } from "react"
import { createPortal } from "react-dom"
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { PaperButton } from "@/components/paper-button"
import { botanicals, type Art } from "@/components/sketch/botanicals"
import { SketchPlant } from "@/components/sketch/sketch-plant"
import { SketchButterfly, SketchCloud, SketchGround } from "@/components/sketch/sketch-scenery"
import { cn } from "@/lib/cn"
import { DrawnWordmark, Wordmark } from "@/components/wordmark"

type Spot = { x: number; h: number; b: number }

type Bed = {
  key: string
  art: Art
  /** The slice of the scroll over which this plant is drawn. */
  at: [number, number]
  desktop: Spot
  /** Leave out to hide the plant on phones. */
  mobile?: Spot
  flip?: boolean
}

const { lavender, rosemary, rose, tulipVine, blossomVine, vanilla } = botanicals

/** Plants that stand on the ground, between the far hills and the front ridge. */
const beds: Bed[] = [
  { key: "rosemary-left", art: rosemary, at: [0.03, 0.36], desktop: { x: 8, h: 34, b: 3 }, mobile: { x: 12, h: 27, b: 2 } },
  { key: "lavender-left", art: lavender, at: [0.08, 0.44], desktop: { x: 24, h: 39, b: 3 } },
  { key: "rose", art: rose, at: [0.13, 0.56], desktop: { x: 48, h: 59, b: 3 }, mobile: { x: 47, h: 40, b: 2 } },
  { key: "tulips", art: tulipVine, at: [0.24, 0.66], desktop: { x: 66, h: 51, b: 3 } },
  { key: "lavender-right", art: lavender, at: [0.34, 0.74], desktop: { x: 84, h: 41, b: 3 }, mobile: { x: 84, h: 32, b: 2 }, flip: true },
  { key: "rosemary-right", art: rosemary, at: [0.44, 0.8], desktop: { x: 98, h: 33, b: 2 }, flip: true },
]

/** The flowering vine hangs in from the top right corner. */
const hanging: Bed[] = [{ key: "blossoms", art: blossomVine, at: [0.2, 0.72], desktop: { x: 81, h: 40, b: 52 } }]

/** The vanilla orchid lies in front of the ridge. */
const lying: Bed[] = [{ key: "vanilla", art: vanilla, at: [0.5, 0.86], desktop: { x: 33, h: 13, b: 0 } }]

function PlantBed({ bed, progress }: { bed: Bed; progress: MotionValue<number> }) {
  const t = useTransform(progress, [bed.at[0], bed.at[1]], [0, 1], { clamp: true })
  const vars = {
    "--x": `${bed.desktop.x}%`,
    "--h": `${bed.desktop.h}%`,
    "--b": `${bed.desktop.b}%`,
    "--xm": `${bed.mobile?.x ?? bed.desktop.x}%`,
    "--hm": `${bed.mobile?.h ?? bed.desktop.h}%`,
    "--bm": `${bed.mobile?.b ?? bed.desktop.b}%`,
    aspectRatio: `${bed.art.w} / ${bed.art.h}`,
  } as CSSProperties
  return (
    <div className={cn("plant-bed absolute", !bed.mobile && "max-md:hidden", bed.flip && "plant-flip")} style={vars}>
      <SketchPlant art={bed.art} t={t} />
    </div>
  )
}

function Chapter({
  progress,
  range,
  last = false,
  className,
  children,
}: {
  progress: MotionValue<number>
  range: [number, number]
  last?: boolean
  className?: string
  children: ReactNode
}) {
  const [a, b] = range
  const input = last ? [a, a + 0.05] : [a, a + 0.05, b - 0.05, b]
  const opacity = useTransform(progress, input, last ? [0, 1] : [0, 1, 1, 0])
  const y = useTransform(progress, input, last ? [80, 0] : [80, 0, 0, -80])
  const rotate = useTransform(progress, input, last ? [7, -1.5] : [7, -1.5, -1.5, -7])
  const pointerEvents = useTransform(opacity, (v) => (v > 0.6 ? "auto" : "none"))
  return (
    <motion.div style={{ opacity, y, rotate, pointerEvents }} className={cn("absolute", className)}>
      {children}
    </motion.div>
  )
}

function Label({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="paper-shadow">
      <div className="notched bg-paper px-4 pt-4 pb-5 sm:px-9 sm:pt-8 sm:pb-9">
        <div className="border border-dashed border-botanical/40 px-4 pt-4 pb-5 sm:px-6 sm:pt-5 sm:pb-6">
          <p className="eyebrow text-botanical">{eyebrow}</p>
          <h2 className="mt-3 font-display text-[clamp(2.1rem,5vw,4.6rem)] leading-[0.9] tracking-[-0.035em] text-ink">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </div>
  )
}

function Scene({ progress, still = false }: { progress: MotionValue<number>; still?: boolean }) {
  const cloudX = useTransform(progress, [0, 1], ["0%", "-30%"])
  const cloudX2 = useTransform(progress, [0, 1], ["0%", "24%"])
  const flyA = useTransform(progress, [0.6, 0.78, 0.9, 1], ["-30vw", "24vw", "40vw", "52vw"])
  const flyAy = useTransform(progress, [0.6, 0.7, 0.8, 0.9, 1], ["10vh", "-6vh", "4vh", "-8vh", "-4vh"])
  const flyB = useTransform(progress, [0.7, 0.86, 1], ["120vw", "70vw", "62vw"])
  const flyBy = useTransform(progress, [0.7, 0.8, 0.9, 1], ["0vh", "-10vh", "2vh", "-6vh"])

  return (
    <div className="absolute inset-0 overflow-hidden bg-canvas">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,#fcdde955,transparent_55%)]" />
      <motion.div style={{ x: cloudX }} className="absolute top-[11%] left-[60%] w-28 md:top-[12%] md:left-[36%] md:w-[clamp(140px,14vw,220px)]">
        <SketchCloud className="w-full cloud-drift" delay={0.3} />
      </motion.div>
      <motion.div style={{ x: cloudX2 }} className="absolute top-[15%] left-[57%] w-[clamp(100px,9vw,150px)] max-md:hidden">
        <SketchCloud className="w-full cloud-drift-slow" delay={0.7} />
      </motion.div>

      <div className="absolute inset-0">
        {hanging.map((bed) => (
          <PlantBed key={bed.key} bed={bed} progress={progress} />
        ))}
      </div>

      <SketchGround layer="back" />
      <div className="absolute inset-0">
        {beds.map((bed) => (
          <PlantBed key={bed.key} bed={bed} progress={progress} />
        ))}
      </div>
      <SketchGround layer="front" />
      <div className="absolute inset-0">
        {lying.map((bed) => (
          <PlantBed key={bed.key} bed={bed} progress={progress} />
        ))}
      </div>

      {still ? null : (
        <>
          <motion.div style={{ x: flyA, y: flyAy }} className="absolute top-[56%] left-0 w-[clamp(54px,6vw,92px)] md:top-[38%]">
            <SketchButterfly className="w-full rotate-12" />
          </motion.div>
          <motion.div style={{ x: flyB, y: flyBy }} className="absolute top-[50%] left-0 w-[clamp(44px,4.6vw,70px)] md:top-[30%]">
            <SketchButterfly className="w-full -rotate-12" />
          </motion.div>
        </>
      )}
    </div>
  )
}

/** Where the wordmark flies: from the hero slot up into the header, over this part of the scroll. */
const flight: [number, number] = [0.004, 0.09]

function Hero({ progress, slotRef }: { progress: MotionValue<number>; slotRef: RefObject<HTMLDivElement | null> }) {
  const opacity = useTransform(progress, [0, 0.05], [1, 0])
  const y = useTransform(progress, [0, 0.08], ["0px", "-48px"])
  return (
    <div className="absolute top-[37%] left-1/2 w-[min(84vw,620px)] -translate-x-1/2 -translate-y-1/2 md:top-[36%] md:w-[min(52vw,680px)]">
      {/* The wordmark itself is drawn by FlyingWordmark, which sits above the header. This keeps its place. */}
      <div ref={slotRef} className="aspect-[147.81/55.14] w-full" />
      <motion.div style={{ opacity, y }} className="absolute inset-x-0 top-full mt-5 text-center md:mt-7">
        <p className="eyebrow hero-in text-botanical [animation-delay:2.3s]">Apothecary</p>
        <h1 className="hero-in mt-3 font-display text-[clamp(1.45rem,5.4vw,2.5rem)] leading-tight tracking-[-0.025em] text-ink [animation-delay:2.5s]">
          <span className="sr-only">Darbious Apothecary. </span>
          Make the everyday <em className="text-pink-deep">extraordinary.</em>
        </h1>
      </motion.div>
    </div>
  )
}

type Geometry = { sx: number; sy: number; sw: number; hx: number; hy: number; hw: number }

const flightEase = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2)
const subscribeNothing = () => () => {}

/**
 * The big wordmark. It writes itself out in the middle of the garden, then rides the
 * scroll up into the header and hands over to the header's own copy of the logo.
 * Rendered into <body> so it can pass over the header bar.
 */
function FlyingWordmark({
  progress,
  slotRef,
  stageRef,
}: {
  progress: MotionValue<number>
  slotRef: RefObject<HTMLDivElement | null>
  stageRef: RefObject<HTMLDivElement | null>
}) {
  const mounted = useSyncExternalStore(subscribeNothing, () => true, () => false)
  const geometry = useMotionValue<Geometry | null>(null)

  useLayoutEffect(() => {
    const measure = () => {
      const slot = slotRef.current
      const stage = stageRef.current
      const target = document.querySelector("[data-header-logo] svg")
      if (!slot || !stage || !target) return
      const s = slot.getBoundingClientRect()
      const st = stage.getBoundingClientRect()
      const h = target.getBoundingClientRect()
      // The stage is pinned to the top of the viewport for the whole flight, so slot positions are taken relative to it.
      geometry.set({ sx: s.left - st.left, sy: s.top - st.top, sw: s.width, hx: h.left, hy: h.top, hw: h.width })
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (slotRef.current) observer.observe(slotRef.current)
    window.addEventListener("resize", measure)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [geometry, slotRef, stageRef])

  const along = (p: number) => flightEase(Math.min(1, Math.max(0, (p - flight[0]) / (flight[1] - flight[0]))))
  const x = useTransform(() => {
    const [geo, t] = [geometry.get(), along(progress.get())]
    return geo ? geo.sx + (geo.hx - geo.sx) * t : 0
  })
  const y = useTransform(() => {
    const [geo, t] = [geometry.get(), along(progress.get())]
    return geo ? geo.sy + (geo.hy - geo.sy) * t : 0
  })
  const scale = useTransform(() => {
    const [geo, t] = [geometry.get(), along(progress.get())]
    return geo ? 1 + (geo.hw / geo.sw - 1) * t : 1
  })
  const width = useTransform(geometry, (geo) => (geo ? geo.sw : 0))
  const rotate = useTransform(progress, (p) => Math.sin(along(p) * Math.PI) * -5)
  const color = useTransform(progress, [flight[0] + 0.03, flight[1]], ["#D9709A", "#F5A9C8"])
  // Read both values every time: useTransform(() => …) follows only the values it reads.
  const opacity = useTransform(() => {
    const [geo, p] = [geometry.get(), progress.get()]
    return geo && p < flight[1] ? 1 : 0
  })

  if (!mounted) return null
  return createPortal(
    <motion.div
      aria-hidden
      style={{ x, y, scale, rotate, width, opacity, color, transformOrigin: "0 0" }}
      className="pointer-events-none fixed top-0 left-0 z-[71] drop-shadow-[0_3px_2px_rgb(20_32_26_/_0.18)]"
    >
      <DrawnWordmark className="block h-auto w-full" />
    </motion.div>,
    document.body,
  )
}

function ScrollHint({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0, 0.04], [1, 0])
  return (
    <motion.p
      style={{ opacity }}
      className="eyebrow absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 text-forest"
      aria-hidden
    >
      <span className="seed-bob inline-block h-3 w-2 rounded-full bg-pink" />
      Scroll to grow
    </motion.p>
  )
}

const chapterPosition = "top-[clamp(5.5rem,13vh,9rem)] left-5 right-5 sm:left-8 sm:right-auto sm:w-[min(30rem,46vw)] lg:left-20"

export function GardenScroll() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const grown = useMotionValue(1)
  const stageRef = useRef<HTMLDivElement>(null)
  const slotRef = useRef<HTMLDivElement>(null)

  // Hide the header's logo while the big one is still on its way up.
  const docked = useRef<boolean | null>(null)
  const dock = (value: number) => {
    const next = reduce || value >= flight[1]
    if (docked.current === next) return
    docked.current = next
    if (next) document.documentElement.removeAttribute("data-logo")
    else document.documentElement.setAttribute("data-logo", "hero")
  }
  useMotionValueEvent(smooth, "change", dock)
  useLayoutEffect(() => {
    docked.current = null
    dock(smooth.get())
    return () => document.documentElement.removeAttribute("data-logo")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  if (reduce) {
    return (
      <>
        <section className="relative min-h-svh overflow-hidden" aria-label="Darbious garden">
          <Scene progress={grown} still />
          <div className="relative z-10 px-5 pt-28 pb-[30svh] text-center sm:px-8 sm:pt-32 md:text-left lg:px-20">
            <Wordmark title="Darbious" className="mx-auto block h-auto w-[min(84vw,520px)] text-pink-deep md:mx-0" />
            <p className="eyebrow mt-5 text-botanical">Apothecary</p>
            <h1 className="mx-auto mt-4 max-w-[11ch] font-display text-[clamp(2.2rem,6vw,5rem)] leading-[0.9] tracking-[-0.04em] md:mx-0">
              Make the everyday <em className="text-pink-deep">extraordinary.</em>
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-ink/85 sm:mt-6 sm:text-lg md:mx-0">
              Personal care for the little rituals that make us human.
            </p>
            <div className="mt-6 flex justify-center sm:mt-8 md:justify-start">
              <PaperButton href="/store">Explore the collection</PaperButton>
            </div>
          </div>
        </section>
        <section className="overflow-x-clip bg-canvas px-5 py-14 sm:px-8 sm:py-20 lg:px-20">
          <div className="grid gap-7 md:grid-cols-3 md:gap-10">
            {chapters.map((chapter) => (
              <Label key={chapter.eyebrow} eyebrow={chapter.eyebrow} title={chapter.title}>
                <p className="mt-4 text-base leading-relaxed sm:mt-5 sm:text-lg">{chapter.body}</p>
                {chapter.cta ? <div className="mt-5">{chapter.cta}</div> : null}
              </Label>
            ))}
          </div>
        </section>
      </>
    )
  }

  return (
    <section ref={ref} className="relative h-[400svh] md:h-[480svh]" aria-label="Darbious garden">
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        <Scene progress={smooth} />
        <Hero progress={smooth} slotRef={slotRef} />
        {chapters.map((chapter, i) => (
          <Chapter
            key={chapter.eyebrow}
            progress={smooth}
            range={chapter.range}
            last={i === chapters.length - 1}
            className={chapterPosition}
          >
            <Label eyebrow={chapter.eyebrow} title={chapter.title}>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-ink/85 sm:mt-5 sm:text-lg">{chapter.body}</p>
              {chapter.cta ? <div className="mt-5 sm:mt-7">{chapter.cta}</div> : null}
            </Label>
          </Chapter>
        ))}
        <ScrollHint progress={smooth} />
      </div>
      <FlyingWordmark progress={smooth} slotRef={slotRef} stageRef={stageRef} />
    </section>
  )
}

const chapters: Array<{ eyebrow: string; title: ReactNode; body: string; range: [number, number]; cta?: ReactNode }> = [
  {
    eyebrow: "No. 01 — Nature",
    title: "A little nature.",
    body: "Darbious Apothecary explores the space between personal care, creativity, and everyday living.",
    range: [0.12, 0.34],
  },
  {
    eyebrow: "No. 02 — Nurture",
    title: "A little nurture.",
    body: "Thoughtfully considered essentials that invite you to slow down, take care, and make the ordinary feel a little more special.",
    range: [0.36, 0.58],
  },
  {
    eyebrow: "No. 03 — Patience",
    title: (
      <>
        Good things grow <em className="text-pink-deep">with time.</em>
      </>
    ),
    body: "Every ritual starts small. A moment in the morning, a little care at night.",
    range: [0.6, 0.8],
  },
  {
    eyebrow: "In bloom",
    title: "Something good is growing.",
    body: "Our current collection is sold out, but this is only the beginning.",
    range: [0.84, 1],
    cta: <PaperButton href="/about">Discover Darbious</PaperButton>,
  },
]
