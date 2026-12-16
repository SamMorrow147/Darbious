import type { CSSProperties } from "react"
import { cn } from "@/lib/cn"
import { spline, type P } from "./pen"

/**
 * Scenery for the sketched garden. These lines trace themselves on when the page loads
 * (pure CSS, see .ink-trace in globals.css); the plants are the ones that follow the scroll.
 */

const trace = (delay: number, time = 1.1) =>
  ({ "--draw-delay": `${delay}s`, "--draw-time": `${time}s` }) as CSSProperties

const bands = [
  { top: [[0, 158], [240, 112], [480, 150], [720, 128], [960, 104], [1200, 142], [1440, 118]] as P[], fill: "#E2E5D3", delay: 0.15 },
  { top: [[0, 214], [300, 180], [560, 224], [820, 196], [1080, 172], [1260, 204], [1440, 188]] as P[], fill: "#D6DCC5", delay: 0.35 },
  { top: [[0, 262], [260, 240], [520, 268], [760, 250], [1000, 236], [1240, 258], [1440, 246]] as P[], fill: "#CBD3B8", delay: 0.55 },
]

function bandPath(top: P[]) {
  return `${spline(top).d}L1440,330L0,330Z`
}

/** Grass flicks along the front ridge. */
const grass = (() => {
  const ridge = spline(bands[2].top)
  const strokes: string[] = []
  const count = 72
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count
    const { p } = ridge.at(u)
    const lean = ((i * 37) % 11) - 5
    const len = 9 + ((i * 53) % 13)
    const x = p[0] + ((i * 17) % 7) - 3
    const y = p[1] + 3
    strokes.push(`M${x.toFixed(1)},${y.toFixed(1)}Q${(x + lean * 0.3).toFixed(1)},${(y - len * 0.6).toFixed(1)} ${(x + lean).toFixed(1)},${(y - len).toFixed(1)}`)
  }
  return strokes
})()

/** A few pencil hatch marks to give the hills some shade. */
const hatches = [
  "M180,238 L196,226 M196,240 L212,228 M212,242 L228,230",
  "M640,232 L656,220 M656,234 L672,222",
  "M1120,214 L1136,202 M1136,216 L1152,204 M1152,218 L1168,206",
  "M420,186 L434,176 M434,188 L448,178",
  "M900,164 L914,154 M914,166 L928,156",
]

/** The ground in two layers, so plants can stand between the far hills and the front ridge. */
export function SketchGround({ layer, className }: { layer: "back" | "front"; className?: string }) {
  const shown = layer === "back" ? bands.slice(0, 2) : bands.slice(2)
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      className={cn("pointer-events-none absolute inset-x-0 bottom-0 h-[26%] w-full md:h-[30%]", className)}
      aria-hidden
    >
      {shown.map((band, i) => (
        <g key={i}>
          <path d={bandPath(band.top)} fill={band.fill} className="wash-in" style={trace(band.delay + 0.5)} />
          <path
            d={spline(band.top).d}
            pathLength={1}
            fill="none"
            stroke="#233C2D"
            strokeWidth={1.5}
           
            className="ink-trace"
            style={trace(band.delay, 1.6)}
          />
        </g>
      ))}
      {layer === "back" ? (
      <g fill="none" stroke="#52664A" strokeWidth={1} strokeLinecap="round">
        {hatches.map((d, i) => (
          <path key={i} d={d} pathLength={1} className="ink-trace" style={trace(1.2 + i * 0.08, 0.5)} />
        ))}
      </g>
      ) : (
      <g fill="none" stroke="#233C2D" strokeWidth={1} strokeLinecap="round">
        {grass.map((d, i) => (
          <path key={i} d={d} pathLength={1} className="ink-trace" style={trace(1 + i * 0.012, 0.35)} />
        ))}
      </g>
      )}
    </svg>
  )
}

export function SketchCloud({ className, delay = 0.4 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="-6 -4 152 64" className={className} aria-hidden>
      <path
        d="M8,52 C-4,52 -4,36 10,34 C8,18 30,12 40,22 C46,4 76,0 86,16 C96,6 120,10 120,30 C136,28 146,46 132,52 Z"
        fill="#FBF8F1"
        className="wash-in"
        style={trace(delay + 0.6)}
      />
      <path
        d="M8,52 C-4,52 -4,36 10,34 C8,18 30,12 40,22 C46,4 76,0 86,16 C96,6 120,10 120,30 C136,28 146,46 132,52 Z"
        pathLength={1}
        fill="none"
        stroke="#52664A"
        strokeWidth={1.1}
        strokeLinejoin="round"
       
        className="ink-trace"
        style={trace(delay, 1.4)}
      />
      <path
        d="M40,22 C44,28 44,32 42,36 M86,16 C90,22 90,28 88,32"
        pathLength={1}
        fill="none"
        stroke="#52664A"
        strokeWidth={0.8}
        strokeLinecap="round"
       
        className="ink-trace"
        style={trace(delay + 1.2, 0.5)}
      />
    </svg>
  )
}

/** An ink butterfly with a blush wash; the wings flap with .butterfly-wings. */
export function SketchButterfly({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" className={cn("overflow-visible", className)} aria-hidden>
      <g className="butterfly-wings" stroke="#233C2D" strokeWidth={1.4} strokeLinejoin="round" vectorEffect="non-scaling-stroke">
        <path d="M50,38 C40,10 14,2 8,14 C2,28 22,40 50,40 Z" fill="#F8C3D8" fillOpacity={0.75} />
        <path d="M50,40 C30,42 14,56 22,68 C30,78 46,62 50,44 Z" fill="#F8C3D8" fillOpacity={0.75} />
        <path d="M50,38 C60,10 86,2 92,14 C98,28 78,40 50,40 Z" fill="#F8C3D8" fillOpacity={0.75} />
        <path d="M50,40 C70,42 86,56 78,68 C70,78 54,62 50,44 Z" fill="#F8C3D8" fillOpacity={0.75} />
        <path d="M24,18 Q34,26 44,34 M76,18 Q66,26 56,34" fill="none" strokeWidth={0.8} />
      </g>
      <path d="M50,30 L50,56" stroke="#233C2D" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M50,30 Q46,18 40,14 M50,30 Q54,18 60,14" fill="none" stroke="#233C2D" strokeWidth={1} strokeLinecap="round" />
    </svg>
  )
}
