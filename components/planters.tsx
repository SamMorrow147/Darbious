"use client"

import { useRef, type CSSProperties } from "react"
import { useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { botanicals, pots, type Art } from "@/components/sketch/botanicals"
import { SketchPlant } from "@/components/sketch/sketch-plant"
import { cn } from "@/lib/cn"

type Planter = {
  plant: Art
  pot: Art
  /** The slice of the section's scroll over which pot, then plant, are drawn. */
  at: [number, number]
  /** Plant height as a share of the slot. */
  height?: number
  className?: string
}

/** Potted line-drawn plants that sketch themselves in as the section scrolls into view. */
export function Planters({ items, className }: { items: Planter[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 70%"] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const grown = useMotionValue(1)
  const progress = reduce ? grown : smooth

  return (
    <div
      ref={ref}
      className={cn("flex items-end justify-center", className)}
      style={{ "--sketch-ink": "#F3EFE5" } as CSSProperties}
    >
      {items.map((item, i) => (
        <PlanterSlot key={i} item={item} progress={progress} />
      ))}
    </div>
  )
}

function PlanterSlot({ item, progress }: { item: Planter; progress: MotionValue<number> }) {
  const [a, b] = item.at
  const potT = useTransform(progress, [a, a + (b - a) * 0.35], [0, 1], { clamp: true })
  const plantT = useTransform(progress, [a + (b - a) * 0.2, b], [0, 1], { clamp: true })
  return (
    <div className={cn("relative aspect-[1/2] w-[31%] max-w-[260px] shrink-0 sm:w-[clamp(110px,18vw,260px)]", item.className)}>
      <div
        className="absolute bottom-[14%] left-1/2 -translate-x-1/2"
        style={{ height: `${(item.height ?? 0.8) * 100}%`, aspectRatio: `${item.plant.w} / ${item.plant.h}` }}
      >
        <SketchPlant art={item.plant} t={plantT} washOpacity={0.92} />
      </div>
      <div className="absolute bottom-0 left-[14%] w-[72%]" style={{ aspectRatio: "240 / 200" }}>
        <SketchPlant art={item.pot} t={potT} />
      </div>
    </div>
  )
}

export const defaultPlanters: Planter[] = [
  { plant: botanicals.rosemary, pot: pots.pink, at: [0, 0.75], height: 0.74, className: "-mr-[4%]" },
  { plant: botanicals.rose, pot: pots.canvas, at: [0.1, 0.9], height: 0.86, className: "z-10" },
  { plant: botanicals.lavenderLoose, pot: pots.sage, at: [0.2, 1], height: 0.78, className: "-ml-[4%]" },
]
