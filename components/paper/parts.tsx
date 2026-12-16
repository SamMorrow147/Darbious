"use client"

import type { ReactNode } from "react"
import type { MotionValue } from "motion/react"
import { bellShape, leafHalves, petalHalves, stemShape, type Cubic } from "@/components/paper/geometry"
import { ink } from "@/components/paper/ink"
import { easeOut, easeOutBack, Piece, type From } from "@/components/paper/piece"

export { ink }

type T = { t: MotionValue<number> }

export function Stem({
  t,
  at,
  curve,
  base,
  tip,
  color,
}: T & { at: [number, number]; curve: Cubic; base: number; tip: number; color: string }) {
  const shape = stemShape(curve, base, tip)
  return (
    <Piece t={t} at={at} box={shape.box} origin={shape.base} from={{ reveal: true }} ease={easeOut}>
      <path d={shape.d} fill={color} />
    </Piece>
  )
}

/** A two-tone leaf that swings out from its stem. `angle` is where it points (-90 = up). */
export function Leaf({
  t,
  at,
  x,
  y,
  length,
  width,
  angle,
  colors,
  from,
}: T & {
  at: [number, number]
  x: number
  y: number
  length: number
  width: number
  angle: number
  colors: [string, string]
  from?: From
}) {
  const { upper, lower } = leafHalves(length, width)
  const swing = (-90 - angle) * 0.75
  return (
    <Piece
      t={t}
      at={at}
      box={[x, y - width / 2, length, width]}
      origin={[0, width / 2]}
      rotate={angle}
      from={from ?? { scale: 0.08, rotate: swing }}
      ease={easeOutBack}
    >
      <path d={upper} fill={colors[0]} />
      <path d={lower} fill={colors[1]} />
    </Piece>
  )
}

/** A two-tone petal pinned at the flower's centre. */
export function Petal({
  t,
  at,
  cx,
  cy,
  w,
  h,
  angle,
  colors,
  tip = "round",
  from,
}: T & {
  at: [number, number]
  cx: number
  cy: number
  w: number
  h: number
  angle: number
  colors: [string, string]
  tip?: "round" | "point"
  from?: From
}) {
  const { left, right } = petalHalves(w, h, tip)
  return (
    <Piece
      t={t}
      at={at}
      box={[cx - w / 2, cy - h, w, h]}
      origin={[w / 2, h]}
      rotate={angle}
      from={from ?? { scale: 0.1, rotate: -40 }}
      ease={easeOutBack}
    >
      <path d={left} fill={colors[0]} />
      <path d={right} fill={colors[1]} />
    </Piece>
  )
}

/** A round piece (flower centres, buds, seeds) that pops into place. */
export function Disc({
  t,
  at,
  cx,
  cy,
  r,
  children,
  from = { scale: 0 },
}: T & { at: [number, number]; cx: number; cy: number; r: number; children: ReactNode; from?: From }) {
  return (
    <Piece t={t} at={at} box={[cx - r, cy - r, r * 2, r * 2]} origin={[r, r]} from={from} ease={easeOutBack}>
      <g transform={`translate(${r} ${r})`}>{children}</g>
    </Piece>
  )
}

/** A hanging bell, pinned at its top. */
export function Bell({
  t,
  at,
  x,
  y,
  w,
  h,
  angle,
  colors,
}: T & {
  at: [number, number]
  x: number
  y: number
  w: number
  h: number
  angle: number
  colors: { body: string; shade: string; mouth: string; spot: string }
}) {
  const shape = bellShape(w, h)
  return (
    <Piece
      t={t}
      at={at}
      box={[x - w / 2, y, w, h]}
      origin={[w / 2, 0]}
      rotate={angle}
      from={{ scale: 0.05, rotate: angle > 0 ? 40 : -40 }}
      ease={easeOutBack}
    >
      <path d={shape.body} fill={colors.body} />
      <path d={shape.shade} fill={colors.shade} />
      <ellipse cx={w / 2} cy={h * 0.93} rx={w * 0.44} ry={h * 0.085} fill={colors.mouth} />
      <circle cx={w * 0.38} cy={h * 0.76} r={w * 0.05} fill={colors.spot} />
      <circle cx={w * 0.56} cy={h * 0.7} r={w * 0.04} fill={colors.spot} />
      <circle cx={w * 0.62} cy={h * 0.82} r={w * 0.045} fill={colors.spot} />
      <path d={`M${w * 0.3} 0 L${w * 0.7} 0 L${w / 2} ${h * 0.16} Z`} fill={ink.moss} />
    </Piece>
  )
}
