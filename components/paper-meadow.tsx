"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"
import {
  animate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { ink } from "@/components/paper/ink"
import { PaperSpace } from "@/components/paper/piece"
import { Daisy, Fern, Foxglove, Poppy, Sprout, Tulip, type PlantKind } from "@/components/paper/plants"
import { Hill } from "@/components/paper/scenery"
import { cn } from "@/lib/cn"

export type MeadowBed = {
  kind: PlantKind
  /** Centre, height and bottom as percentages of the meadow. */
  x: number
  h: number
  b?: number
  flip?: boolean
  tone?: "canvas" | "blush"
  at?: [number, number]
  hideOnMobile?: boolean
  /** A tighter spot so tall plants stay out of the headline on a phone. */
  mobile?: { x?: number; h?: number }
}

function render(kind: PlantKind, t: MotionValue<number>, tone?: "canvas" | "blush") {
  switch (kind) {
    case "tulip":
      return <Tulip t={t} />
    case "daisy":
      return <Daisy t={t} tone={tone} />
    case "fern":
      return <Fern t={t} />
    case "poppy":
      return <Poppy t={t} />
    case "foxglove":
      return <Foxglove t={t} />
    case "sprout":
      return <Sprout t={t} />
  }
}

function Bed({ bed, progress, index, count }: { bed: MeadowBed; progress: MotionValue<number>; index: number; count: number }) {
  const at = bed.at ?? [(index / count) * 0.45, 0.55 + (index / count) * 0.45]
  const t = useTransform(progress, at, [0, 1], { clamp: true })
  const style = {
    "--x": `${bed.x}%`,
    "--h": `${bed.h}%`,
    "--b": `${bed.b ?? 4}%`,
    "--xm": `${bed.mobile?.x ?? bed.x}%`,
    "--hm": `${bed.mobile?.h ?? bed.h * 0.8}%`,
    "--bm": `${bed.b ?? 4}%`,
  } as CSSProperties
  return (
    <PaperSpace className={cn("plant-bed", bed.flip && "plant-flip", bed.hideOnMobile && "max-md:hidden")} style={style}>
      {render(bed.kind, t, bed.tone)}
    </PaperSpace>
  )
}

/**
 * Hills and cut-paper plants.
 * `grow="mount"` plays once on load; `grow="scroll"` follows the section into view.
 */
export function PaperMeadow({
  beds,
  grow = "mount",
  hills = ["sage", "moss", "forest"],
  delay = 0.2,
  duration = 2.6,
  className,
  children,
}: {
  beds: MeadowBed[]
  grow?: "mount" | "scroll"
  hills?: [string, string, string]
  delay?: number
  duration?: number
  className?: string
  children?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const time = useMotionValue(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
  const scrolled = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const done = useMotionValue(1)

  useEffect(() => {
    if (grow !== "mount" || reduce) return
    const controls = animate(time, 1, { duration, delay, ease: "linear" })
    return () => controls.stop()
  }, [grow, reduce, time, duration, delay])

  const progress = reduce ? done : grow === "mount" ? time : scrolled
  const colors = hills.map((name) => ink[name as keyof typeof ink] ?? name)

  return (
    <div ref={ref} className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {children}
      <Hill layer="back" color={colors[0]} />
      <Hill layer="mid" color={colors[1]} />
      <div className="absolute inset-0">
        {beds.map((bed, i) => (
          <Bed key={`${bed.kind}-${i}`} bed={bed} progress={progress} index={i} count={beds.length} />
        ))}
      </div>
      <Hill layer="front" color={colors[2]} />
    </div>
  )
}
