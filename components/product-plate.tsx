import type { CSSProperties, ReactNode } from "react"
import Image from "next/image"
import { leafHalves } from "@/components/paper/geometry"
import { ink } from "@/components/paper/ink"
import type { ProductSlug } from "@/lib/products"
import { cn } from "@/lib/cn"

type View = "primary" | "detail"

/**
 * A cut-paper still life for each product.
 * Layers carry a depth; inside a hovered `.group` they drift apart.
 */
function Layer({ depth, children, shadow = "drop" }: { depth: number; children: ReactNode; shadow?: "drop" | "sm" }) {
  return (
    <g className="plate-layer" style={{ "--d": depth } as CSSProperties}>
      <g filter={shadow === "sm" ? "url(#paper-drop-sm)" : "url(#paper-drop)"}>{children}</g>
    </g>
  )
}

type LeafSpec = [x: number, y: number, length: number, width: number, angle: number, a: string, b: string]

function Leaves({ items }: { items: LeafSpec[] }) {
  return (
    <>
      {items.map(([x, y, length, width, angle, a, b], i) => {
        const { upper, lower } = leafHalves(length, width)
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${angle}) translate(0 ${-width / 2})`}>
            <path d={upper} fill={a} />
            <path d={lower} fill={b} />
          </g>
        )
      })}
    </>
  )
}

function Flower({ x, y, r, petals = 8, colors }: { x: number; y: number; r: number; petals?: number; colors: [string, string, string] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse
          key={i}
          cx={0}
          cy={-r * 0.62}
          rx={r * 0.32}
          ry={r * 0.62}
          fill={i % 2 ? colors[0] : colors[1]}
          transform={`rotate(${(i * 360) / petals})`}
        />
      ))}
      <circle r={r * 0.3} fill={colors[2]} />
    </g>
  )
}

const arch = "M170 920 L170 400 A230 230 0 0 1 630 400 L630 920 Z"
const floor = "M0 1000 L0 872 C120 852 220 884 360 870 C500 856 600 890 800 862 L800 1000 Z"

function Label({
  x,
  y,
  w,
  h,
  fill,
  line,
  text,
  textFill,
}: {
  x: number
  y: number
  w: number
  h: number
  fill: string
  line: string
  text: string
  textFill: string
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={6} fill="none" stroke={line} strokeWidth={2} strokeDasharray="5 5" />
      <g transform={`translate(${x + w / 2} ${y + 46})`} fill={ink.pink}>
        <ellipse cx={-7} cy={0} rx={6} ry={12} transform="rotate(-32 -7 0)" />
        <ellipse cx={7} cy={0} rx={6} ry={12} transform="rotate(32 7 0)" />
      </g>
      <text
        x={x + w / 2}
        y={y + h / 2 + 18}
        textAnchor="middle"
        className="font-display"
        fontSize={Math.min(44, w / 4.2)}
        fill={textFill}
      >
        {text}
      </text>
      <rect x={x + w / 2 - 34} y={y + h - 44} width={68} height={4} rx={2} fill={line} />
    </g>
  )
}

function HairCare() {
  return (
    <>
      <rect width="800" height="1000" fill={ink.forest} />
      <Layer depth={1}>
        <path d={arch} fill={ink.botanical} />
      </Layer>
      <Layer depth={2}>
        <Leaves
          items={[
            [300, 860, 340, 120, -128, ink.moss, ink.forestDeep],
            [500, 860, 320, 110, -54, ink.fern, ink.moss],
            [400, 880, 380, 90, -96, ink.sage, ink.fern],
          ]}
        />
      </Layer>
      <Layer depth={3}>
        <path d="M296 420 Q296 380 340 372 L460 372 Q504 380 504 420 L504 830 Q504 870 464 870 L336 870 Q296 870 296 830 Z" fill={ink.paper} />
        <rect x="362" y="320" width="76" height="60" fill={ink.cream} />
        <path d="M338 330 L338 270 Q338 236 372 236 L428 236 Q462 236 462 270 L462 330 Z" fill={ink.pink} />
        <rect x="338" y="300" width="124" height="14" fill={ink.pinkDeep} />
      </Layer>
      <Layer depth={4} shadow="sm">
        <Label x={318} y={500} w={164} h={250} fill={ink.forest} line={ink.sage} text="Hair" textFill={ink.paper} />
      </Layer>
      <Layer depth={5}>
        <path d={floor} fill={ink.forestDeep} />
        <Leaves
          items={[
            [150, 900, 170, 60, -70, ink.sage, ink.fern],
            [640, 900, 150, 54, -116, ink.sage, ink.fern],
          ]}
        />
        <Flower x={196} y={772} r={46} colors={[ink.pink, ink.pinkSoft, ink.paper]} />
      </Layer>
    </>
  )
}

function Ointment() {
  return (
    <>
      <rect width="800" height="1000" fill={ink.sage} />
      <Layer depth={1}>
        <path d={arch} fill={ink.canvas} />
      </Layer>
      <Layer depth={2}>
        <Leaves
          items={[
            [230, 640, 260, 96, -150, ink.botanical, ink.forest],
            [570, 640, 260, 96, -30, ink.botanical, ink.forest],
            [400, 600, 300, 100, -90, ink.moss, ink.botanical],
          ]}
        />
        <Flower x={400} y={330} r={70} petals={10} colors={[ink.pink, ink.pinkSoft, ink.forest]} />
      </Layer>
      <Layer depth={3}>
        <path d="M232 600 L232 790 Q232 840 400 840 Q568 840 568 790 L568 600 Z" fill={ink.paper} />
        <ellipse cx="400" cy="600" rx="168" ry="40" fill={ink.cream} />
      </Layer>
      <Layer depth={4} shadow="sm">
        <path d="M232 676 L568 676 L568 760 Q400 790 232 760 Z" fill={ink.forest} />
        <text x="400" y="736" textAnchor="middle" className="font-display" fontSize="40" fill={ink.paper}>
          Healing
        </text>
      </Layer>
      <Layer depth={5}>
        <path d="M222 520 L222 584 Q222 622 400 622 Q578 622 578 584 L578 520 Z" fill={ink.pinkDeep} />
        <ellipse cx="400" cy="520" rx="178" ry="44" fill={ink.pink} />
        <ellipse cx="400" cy="520" rx="120" ry="26" fill={ink.pinkSoft} />
      </Layer>
      <Layer depth={6}>
        <path d={floor} fill={ink.botanical} />
        <Leaves
          items={[
            [110, 920, 160, 56, -60, ink.forest, ink.forestDeep],
            [700, 930, 170, 56, -120, ink.forest, ink.forestDeep],
          ]}
        />
      </Layer>
    </>
  )
}

function BodyWash() {
  return (
    <>
      <rect width="800" height="1000" fill={ink.pink} />
      <Layer depth={1}>
        <path d={arch} fill={ink.blush} />
      </Layer>
      <Layer depth={2}>
        <Leaves
          items={[
            [280, 820, 330, 110, -120, ink.botanical, ink.forest],
            [520, 820, 330, 110, -60, ink.moss, ink.botanical],
            [400, 860, 300, 80, -90, ink.sage, ink.fern],
          ]}
        />
      </Layer>
      <Layer depth={3}>
        <path d="M290 470 Q290 420 340 414 L460 414 Q510 420 510 470 L510 836 Q510 876 470 876 L330 876 Q290 876 290 836 Z" fill={ink.forest} />
        <rect x="372" y="344" width="56" height="74" fill={ink.forestDeep} />
        <path d="M352 352 L352 318 L470 318 Q498 318 506 336 L516 352 Z" fill={ink.paper} />
        <rect x="390" y="272" width="22" height="50" fill={ink.cream} />
        <path d="M346 272 L456 272 L456 252 Q456 238 440 238 L362 238 Q346 238 346 252 Z" fill={ink.paper} />
      </Layer>
      <Layer depth={4} shadow="sm">
        <Label x={314} y={520} w={172} h={260} fill={ink.paper} line={ink.botanical} text="Body" textFill={ink.forest} />
      </Layer>
      <Layer depth={5}>
        <path d={floor} fill={ink.pinkDeep} />
        <Flower x={620} y={800} r={54} colors={[ink.paper, ink.cream, ink.pink]} />
        <Leaves items={[[170, 920, 180, 60, -72, ink.forest, ink.forestDeep]]} />
      </Layer>
    </>
  )
}

function Tote() {
  return (
    <>
      <rect width="800" height="1000" fill={ink.botanical} />
      <Layer depth={1}>
        <path d={arch} fill={ink.forest} />
      </Layer>
      <Layer depth={2}>
        <Leaves
          items={[
            [200, 760, 300, 110, -110, ink.moss, ink.forestDeep],
            [600, 760, 300, 110, -70, ink.moss, ink.forestDeep],
          ]}
        />
      </Layer>
      <Layer depth={3}>
        <path
          d="M290 470 L290 330 Q290 250 360 250 L440 250 Q510 250 510 330 L510 470 L480 470 L480 334 Q480 282 436 282 L364 282 Q320 282 320 334 L320 470 Z"
          fill={ink.cream}
        />
        <path d="M210 440 L590 440 L620 900 L180 900 Z" fill={ink.paper} />
        <path
          d="M240 520 C300 470 380 560 440 500 C520 430 560 540 600 520 L604 600 C540 620 500 560 430 600 C360 640 300 560 236 600 Z"
          fill={ink.pink}
          opacity="0.92"
        />
        <circle cx="270" cy="660" r="18" fill={ink.pink} />
        <circle cx="560" cy="700" r="12" fill={ink.pink} />
        <circle cx="520" cy="470" r="8" fill={ink.pink} />
      </Layer>
      <Layer depth={5}>
        <path d={floor} fill={ink.forestDeep} />
        <Leaves
          items={[
            [120, 920, 200, 70, -62, ink.sage, ink.fern],
            [690, 930, 190, 66, -118, ink.sage, ink.fern],
          ]}
        />
      </Layer>
    </>
  )
}

const plates: Record<ProductSlug, () => ReactNode> = {
  "hair-care": HairCare,
  "healing-ointment": Ointment,
  "hand-body-wash": BodyWash,
  "cooking-oil": BodyWash,
  "signature-tote": Tote,
}

export function ProductPlate({
  slug,
  view = "primary",
  className,
  priority = false,
}: {
  slug: ProductSlug
  view?: View
  className?: string
  priority?: boolean
}) {
  const Plate = plates[slug]
  const tote = slug === "signature-tote"
  const detail = view === "detail"

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <svg
        viewBox={detail ? "180 300 440 550" : "0 0 800 1000"}
        preserveAspectRatio={detail ? "xMidYMid slice" : "xMidYMax slice"}
        className="h-full w-full"
        aria-hidden
      >
        <Plate />
      </svg>
      {tote ? (
        <div
          className={cn(
            "plate-layer pointer-events-none absolute",
            detail ? "top-[50%] left-[19%] w-[62%]" : "top-[62%] left-[31%] w-[38%]",
          )}
          style={{ "--d": 4 } as CSSProperties}
        >
          <Image src="/brand/logo.png" alt="" width={616} height={230} priority={priority} className="h-auto w-full -rotate-3" />
        </div>
      ) : null}
    </div>
  )
}
