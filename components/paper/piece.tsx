"use client"

import { createContext, useContext, type CSSProperties, type ReactNode } from "react"
import { motion, useTransform, type MotionValue } from "motion/react"
import { cn } from "@/lib/cn"

export type Box = [number, number, number, number]

/** Where a piece starts before it settles. x and y are percentages of the piece's own size. */
export type From = {
  x?: number
  y?: number
  rotate?: number
  scale?: number
  scaleX?: number
  scaleY?: number
  rotateY?: number
  /** Reveal from the bottom edge, like a strip pushed up from behind the ground. */
  reveal?: boolean
}

export type Ease = (value: number) => number

export const easeOut: Ease = (v) => 1 - Math.pow(1 - v, 3)
export const easeOutBack: Ease = (v) => {
  const c1 = 1.5
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2)
}
export const easeInOut: Ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2)

const SpaceContext = createContext({ w: 500, h: 1000 })

/** A positioned box that holds pieces drawn in a shared coordinate space. */
export function PaperSpace({
  w = 500,
  h = 1000,
  className,
  style,
  children,
}: {
  w?: number
  h?: number
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <div className={cn("absolute", className)} style={{ aspectRatio: `${w} / ${h}`, ...style }}>
      <SpaceContext.Provider value={{ w, h }}>{children}</SpaceContext.Provider>
    </div>
  )
}

/**
 * One cut piece of paper.
 * Its children are drawn in the piece's own box (0..w, 0..h) and it travels
 * from `from` to rest while `t` moves through `at`.
 */
export function Piece({
  t,
  at,
  box,
  origin,
  rotate = 0,
  from,
  ease = easeOut,
  shadow = "piece",
  children,
}: {
  t: MotionValue<number>
  at: [number, number]
  box: Box
  origin: [number, number]
  rotate?: number
  from: From
  ease?: Ease
  shadow?: "piece" | "deep" | "none"
  children: ReactNode
}) {
  const space = useContext(SpaceContext)
  const [bx, by, bw, bh] = box
  const [start, end] = at

  const progress = useTransform(t, (value) =>
    Math.min(1, Math.max(0, (value - start) / Math.max(0.0001, end - start))),
  )

  const transform = useTransform(progress, (raw) => {
    const v = ease(raw)
    const k = 1 - v
    const x = (from.x ?? 0) * k
    const y = (from.y ?? 0) * k
    const r = rotate + (from.rotate ?? 0) * k
    const s = from.scale === undefined ? 1 : from.scale + (1 - from.scale) * v
    const sx = s * (from.scaleX === undefined ? 1 : from.scaleX + (1 - from.scaleX) * v)
    const sy = s * (from.scaleY === undefined ? 1 : from.scaleY + (1 - from.scaleY) * v)
    const ry = (from.rotateY ?? 0) * k
    const flip = ry ? ` perspective(900px) rotateY(${ry.toFixed(2)}deg)` : ""
    return `translate(${x.toFixed(2)}%, ${y.toFixed(2)}%) rotate(${r.toFixed(2)}deg)${flip} scale(${Math.max(0, sx).toFixed(3)}, ${Math.max(0, sy).toFixed(3)})`
  })

  const opacity = useTransform(progress, (raw) => (raw <= 0 ? 0 : Math.min(1, raw * 6)))
  const clipPath = useTransform(progress, (raw) =>
    from.reveal ? `inset(${((1 - ease(raw)) * 100).toFixed(2)}% -40% 0 -40%)` : "none",
  )

  return (
    <div
      className={cn(
        "pointer-events-none absolute",
        shadow === "piece" && "paper-piece",
        shadow === "deep" && "paper-deep",
      )}
      style={{
        left: `${(bx / space.w) * 100}%`,
        top: `${(by / space.h) * 100}%`,
        width: `${(bw / space.w) * 100}%`,
        height: `${(bh / space.h) * 100}%`,
      }}
    >
      <motion.div
        className="h-full w-full"
        style={{
          transform,
          opacity,
          clipPath,
          transformOrigin: `${(origin[0] / bw) * 100}% ${(origin[1] / bh) * 100}%`,
        }}
      >
        <svg viewBox={`0 0 ${bw} ${bh}`} className="block h-full w-full overflow-visible" aria-hidden>
          {children}
        </svg>
      </motion.div>
    </div>
  )
}
