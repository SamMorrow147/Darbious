"use client"

import { useCallback, useLayoutEffect, useRef, type CSSProperties } from "react"
import { useMotionValueEvent, type MotionValue } from "motion/react"
import { cn } from "@/lib/cn"
import type { Art } from "./botanicals"

/** Line weight on screen, in px, whatever size the drawing is shown at. */
const weight = { ink: 1.3, fine: 0.85, pencil: 0.8 }

/**
 * Draws a botanical as `t` goes from 0 to 1: each line traces on in its own window,
 * then the soft washes of color bloom in underneath.
 * Styles are written straight to the paths, so scrolling never re-renders React.
 */
export function SketchPlant({
  art,
  t,
  className,
  style,
  washOpacity = 0.62,
}: {
  art: Art
  t: MotionValue<number>
  /** How strong the color washes get; raise it on dark paper. */
  washOpacity?: number
  className?: string
  style?: CSSProperties
}) {
  const svgRef = useRef<SVGSVGElement>(null)
  const lines = useRef<Array<SVGPathElement | null>>([])
  const fills = useRef<Array<SVGPathElement | null>>([])
  const last = useRef<number[]>([])

  const apply = useCallback(
    (v: number) => {
      art.strokes.forEach((stroke, i) => {
        const el = lines.current[i]
        if (!el) return
        const k = Math.max(0, Math.min(1, (v - stroke.at[0]) / (stroke.at[1] - stroke.at[0])))
        if (last.current[i] === k) return
        last.current[i] = k
        el.style.visibility = k <= 0 ? "hidden" : "visible"
        el.style.strokeDashoffset = String(1.01 * (1 - k))
      })
      art.washes.forEach((wash, i) => {
        const el = fills.current[i]
        if (!el) return
        const k = Math.max(0, Math.min(1, (v - wash.at[0]) / (wash.at[1] - wash.at[0])))
        el.style.opacity = String(k * (wash.opacity ?? washOpacity))
      })
    },
    [art, washOpacity],
  )

  useMotionValueEvent(t, "change", apply)

  useLayoutEffect(() => {
    last.current = []
    apply(t.get())
  }, [apply, t])

  // Keep line weights steady in px as the drawing scales.
  useLayoutEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const update = () => {
      const unit = art.h / Math.max(1, svg.getBoundingClientRect().height)
      svg.style.setProperty("--ink", String(weight.ink * unit))
      svg.style.setProperty("--fine", String(weight.fine * unit))
      svg.style.setProperty("--pencil", String(weight.pencil * unit))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(svg)
    return () => observer.disconnect()
  }, [art.h])

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${art.w} ${art.h}`}
      className={cn("sketch block h-full w-full overflow-visible", className)}
      style={style}
      aria-hidden
    >
      <g>
        {art.washes.map((wash, i) => (
          <path
            key={`w${i}`}
            ref={(el) => {
              fills.current[i] = el
            }}
            d={wash.d}
            fill={wash.fill}
            style={{ opacity: 0 }}
          />
        ))}
      </g>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {art.strokes.map((stroke, i) => (
          <path
            key={`s${i}`}
            ref={(el) => {
              lines.current[i] = el
            }}
            d={stroke.d}
            pathLength={1}
            strokeDasharray="1 2"
            className={`sketch-${stroke.kind}`}
            style={{ strokeDashoffset: 1.01, visibility: "hidden", stroke: stroke.color }}
          />
        ))}
      </g>
    </svg>
  )
}
