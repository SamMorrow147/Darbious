import { leafHalves } from "@/components/paper/geometry"
import { ink } from "@/components/paper/ink"
import { cn } from "@/lib/cn"

/**
 * Shared SVG filters. Rendered once in the layout and referenced by id,
 * so every static cut-out casts the same soft paper shadow.
 */
export function PaperDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <defs>
        <filter id="paper-drop" x="-15%" y="-15%" width="130%" height="140%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#14201A" floodOpacity="0.28" />
        </filter>
        <filter id="paper-drop-sm" x="-15%" y="-15%" width="130%" height="140%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#14201A" floodOpacity="0.3" />
        </filter>
        <filter id="paper-rise" x="-5%" y="-40%" width="110%" height="160%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="-4" stdDeviation="7" floodColor="#14201A" floodOpacity="0.32" />
        </filter>
      </defs>
    </svg>
  )
}

/* ---------- hills ---------- */

function grassLine() {
  const points: string[] = ["M0 320", "L0 268"]
  let x = 0
  let i = 0
  while (x < 1440) {
    const base = (v: number) => 262 + Math.sin(v / 95) * 12 + Math.sin(v / 37) * 6
    const step = 14 + ((i * 7) % 9)
    const height = 18 + ((i * 37) % 41) + (i % 5 === 0 ? 26 : 0)
    const lean = ((i * 13) % 11) - 5
    points.push(`L${x + step * 0.5 + lean} ${(base(x) - height).toFixed(1)}`)
    points.push(`L${x + step} ${base(x + step).toFixed(1)}`)
    x += step
    i++
  }
  points.push("L1440 320 Z")
  return points.join(" ")
}

const hills = {
  back: "M0 128 C140 64 300 70 430 112 C560 156 700 58 868 78 C1016 96 1104 150 1244 102 C1336 72 1400 80 1440 92 L1440 320 L0 320 Z",
  mid: "M0 186 C140 148 262 204 404 182 C560 156 642 212 822 192 C980 172 1082 138 1222 168 C1322 190 1392 170 1440 160 L1440 320 L0 320 Z",
  front: grassLine(),
}

export function Hill({
  layer,
  color,
  className,
}: {
  layer: keyof typeof hills
  color: string
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 w-full",
        layer === "front" ? "h-[27%] md:h-[34%]" : "h-[32%] md:h-[40%]",
        className,
      )}
      aria-hidden
    >
      <path d={hills[layer]} fill={color} filter="url(#paper-rise)" />
    </svg>
  )
}

/* ---------- sky ---------- */

export function PaperSun({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={cn("pointer-events-none", className)} aria-hidden>
      <g filter="url(#paper-drop)">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M100 6 L110 34 L90 34 Z"
            fill={i % 2 ? ink.blush : ink.pinkSoft}
            transform={`rotate(${i * 30} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="62" fill={ink.pink} filter="url(#paper-drop)" />
      <circle cx="100" cy="100" r="44" fill={ink.pinkSoft} filter="url(#paper-drop-sm)" />
      <circle cx="100" cy="100" r="26" fill={ink.blush} filter="url(#paper-drop-sm)" />
    </svg>
  )
}

export function Cloud({ className, variant = 0 }: { className?: string; variant?: 0 | 1 }) {
  const d =
    variant === 0
      ? "M36 104 C6 104 4 66 38 62 C40 30 92 18 116 46 C134 12 196 14 206 52 C246 44 280 74 262 104 Z"
      : "M28 96 C2 94 8 62 34 62 C44 40 82 40 92 58 C108 30 160 32 168 64 C200 60 214 84 198 96 Z"
  return (
    <svg viewBox="0 0 290 120" className={cn("pointer-events-none", className)} aria-hidden>
      <path d={d} fill={ink.paper} filter="url(#paper-drop-sm)" />
      <path d={d} fill={ink.cream} transform="translate(18 26) scale(0.8)" opacity="0.7" />
    </svg>
  )
}

/* ---------- framing foliage ---------- */

const frameLeaves: Array<{ x: number; y: number; length: number; width: number; angle: number; colors: [string, string] }> = [
  { x: -20, y: 420, length: 300, width: 120, angle: -48, colors: [ink.botanical, ink.forest] },
  { x: -30, y: 440, length: 360, width: 130, angle: -78, colors: [ink.moss, ink.botanical] },
  { x: 10, y: 430, length: 250, width: 100, angle: -22, colors: [ink.fern, ink.moss] },
  { x: -10, y: 450, length: 200, width: 84, angle: -4, colors: [ink.forest, ink.forestDeep] },
  { x: 40, y: 450, length: 170, width: 70, angle: -60, colors: [ink.sage, ink.fern] },
]

/** A cluster of big cut leaves for the bottom corners of a scene. */
export function CornerLeaves({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 460"
      className={cn("pointer-events-none", flip && "-scale-x-100", className)}
      aria-hidden
    >
      {frameLeaves.map((leaf, i) => {
        const { upper, lower } = leafHalves(leaf.length, leaf.width)
        return (
          <g
            key={i}
            filter="url(#paper-drop)"
            transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) translate(0 ${-leaf.width / 2})`}
          >
            <path d={upper} fill={leaf.colors[0]} />
            <path d={lower} fill={leaf.colors[1]} />
          </g>
        )
      })}
    </svg>
  )
}

/* ---------- edges ---------- */

const edges = [
  "M0 80 L0 40 C90 18 170 44 268 34 C380 22 450 52 574 40 C690 28 760 10 884 26 C1010 42 1090 58 1204 38 C1300 22 1380 30 1440 36 L1440 80 Z",
  "M0 80 L0 30 C60 30 70 52 120 52 C170 52 176 28 240 28 C304 28 310 52 360 52 C410 52 416 28 480 28 C544 28 550 52 600 52 C650 52 656 28 720 28 C784 28 790 52 840 52 C890 52 896 28 960 28 C1024 28 1030 52 1080 52 C1130 52 1136 28 1200 28 C1264 28 1270 52 1320 52 C1370 52 1376 30 1440 30 L1440 80 Z",
  "M0 80 L0 50 C120 30 240 22 380 36 C520 50 600 64 760 48 C900 34 980 14 1120 22 C1250 30 1350 52 1440 44 L1440 80 Z",
]

/**
 * The cut top edge of a section, sitting just above it so the section
 * reads as a sheet of paper laid over the one before.
 */
export function PaperEdge({
  color,
  variant = 0,
  className,
  flip = false,
}: {
  color: string
  variant?: 0 | 1 | 2
  className?: string
  flip?: boolean
}) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-[calc(100%-2px)] h-[clamp(28px,4.5vw,64px)] w-full",
        flip && "-scale-x-100",
        className,
      )}
      aria-hidden
    >
      <path d={edges[variant]} fill={color} filter="url(#paper-rise)" />
    </svg>
  )
}

/* ---------- butterfly ---------- */

export function Butterfly({ className, colors = [ink.pink, ink.blush] }: { className?: string; colors?: [string, string] }) {
  const wing = (
    <>
      <path d="M60 48 C40 4 2 6 8 34 C12 52 38 56 60 52 Z" fill={colors[0]} />
      <path d="M60 52 C36 56 16 78 30 90 C42 100 56 78 60 58 Z" fill={colors[1]} />
      <circle cx="26" cy="30" r="5" fill={ink.paper} />
    </>
  )
  return (
    <svg viewBox="0 0 120 100" className={cn("pointer-events-none overflow-visible", className)} aria-hidden>
      <g filter="url(#paper-drop-sm)">
        <g className="butterfly-wings">
          {wing}
          <g transform="translate(120 0) scale(-1 1)">{wing}</g>
        </g>
        <rect x="56" y="34" width="8" height="42" rx="4" fill={ink.ink} />
        <path d="M59 36 Q50 16 44 12 M61 36 Q70 16 76 12" stroke={ink.ink} strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}
