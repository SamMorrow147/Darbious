"use client"

import { Fragment } from "react"
import type { MotionValue } from "motion/react"
import { cubicAngle, cubicPoint, fanPetal, ring, type Cubic } from "@/components/paper/geometry"
import { ink } from "@/components/paper/ink"
import { Bell, Disc, Leaf, Petal, Stem } from "@/components/paper/parts"
import { easeOutBack, Piece } from "@/components/paper/piece"

/**
 * Each plant is drawn in a 500 × 1000 box with its root at (250, 1000).
 * `t` runs 0 → 1 across the plant's whole growth.
 */
type PlantProps = { t: MotionValue<number> }

export type PlantKind = "tulip" | "daisy" | "fern" | "poppy" | "foxglove" | "sprout"

export function Tulip({ t }: PlantProps) {
  const head: [number, number] = [262, 352]
  return (
    <>
      <Leaf t={t} at={[0.16, 0.5]} x={246} y={936} length={420} width={88} angle={-110} colors={[ink.fern, ink.botanical]} />
      <Stem t={t} at={[0, 0.45]} curve={[[250, 1000], [236, 780], [278, 540], [262, 340]]} base={16} tip={10} color={ink.botanical} />
      <Leaf t={t} at={[0.26, 0.6]} x={254} y={890} length={350} width={76} angle={-64} colors={[ink.sage, ink.moss]} />
      <Petal t={t} at={[0.42, 0.7]} cx={head[0]} cy={head[1]} w={100} h={176} angle={-24} tip="point" colors={[ink.pinkDeep, ink.pinkDark]} />
      <Petal t={t} at={[0.45, 0.73]} cx={head[0]} cy={head[1]} w={100} h={176} angle={24} tip="point" colors={[ink.pinkDeep, ink.pinkDark]} />
      <Petal t={t} at={[0.5, 0.78]} cx={head[0]} cy={head[1]} w={104} h={190} angle={0} tip="point" colors={[ink.pink, ink.pinkDeep]} />
      <Petal
        t={t}
        at={[0.62, 0.92]}
        cx={head[0] - 6}
        cy={head[1] + 6}
        w={92}
        h={158}
        angle={-9}
        tip="point"
        colors={[ink.blush, ink.pinkSoft]}
        from={{ scale: 0.1, rotate: -50 }}
      />
      <Petal
        t={t}
        at={[0.68, 1]}
        cx={head[0] + 6}
        cy={head[1] + 6}
        w={92}
        h={158}
        angle={9}
        tip="point"
        colors={[ink.pinkSoft, ink.pink]}
        from={{ scale: 0.1, rotate: 50 }}
      />
    </>
  )
}

export function Daisy({ t, tone = "canvas" }: PlantProps & { tone?: "canvas" | "blush" }) {
  const head: [number, number] = [236, 384]
  const petals = 14
  const colors: [string, string] = tone === "canvas" ? [ink.paper, ink.cream] : [ink.blush, ink.pinkSoft]
  return (
    <>
      <Stem t={t} at={[0.22, 0.48]} curve={[[244, 716], [264, 640], [300, 560], [322, 476]]} base={7} tip={5} color={ink.moss} />
      <Disc t={t} at={[0.42, 0.62]} cx={322} cy={462} r={26}>
        <ellipse cx={0} cy={-4} rx={15} ry={22} fill={tone === "canvas" ? ink.cream : ink.pinkSoft} />
        <path d="M-17 2 Q0 -8 17 2 L12 18 Q0 24 -12 18 Z" fill={ink.fern} />
      </Disc>
      <Stem t={t} at={[0, 0.42]} curve={[[250, 1000], [264, 800], [222, 560], [236, 392]]} base={11} tip={7} color={ink.moss} />
      <Leaf t={t} at={[0.16, 0.46]} x={250} y={806} length={176} width={48} angle={-152} colors={[ink.sage, ink.fern]} />
      <Leaf t={t} at={[0.24, 0.52]} x={244} y={650} length={150} width={42} angle={-30} colors={[ink.sageLight, ink.sage]} />
      {Array.from({ length: petals }, (_, i) => {
        const start = 0.44 + (i / petals) * 0.26
        return (
          <Petal
            key={i}
            t={t}
            at={[start, start + 0.24]}
            cx={head[0]}
            cy={head[1]}
            w={46}
            h={132}
            angle={(i / petals) * 360 + 6}
            colors={colors}
            from={{ scale: 0.1, rotate: -70 }}
          />
        )
      })}
      <Disc t={t} at={[0.72, 0.94]} cx={head[0]} cy={head[1]} r={46}>
        <circle r={42} fill={tone === "canvas" ? ink.pink : ink.forest} />
        <circle r={27} fill={tone === "canvas" ? ink.pinkDeep : ink.botanical} />
        {ring(11, 34, 10).map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={3.6} fill={tone === "canvas" ? ink.blush : ink.sage} />
        ))}
        {ring(5, 13, 30).map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill={tone === "canvas" ? ink.blush : ink.sage} />
        ))}
      </Disc>
    </>
  )
}

export function Fern({ t }: PlantProps) {
  const curve: Cubic = [[262, 1000], [252, 720], [205, 430], [112, 250]]
  const pairs = 15
  return (
    <>
      <Stem t={t} at={[0, 0.62]} curve={curve} base={9} tip={3} color={ink.botanical} />
      {Array.from({ length: pairs }, (_, i) => {
        const s = 0.08 + i * 0.058
        const [x, y] = cubicPoint(curve, s)
        const along = cubicAngle(curve, s)
        const length = 150 * (1 - 0.74 * s)
        const width = length * 0.32
        const start = 0.08 + s * 0.58
        const colors: [string, string] = i % 2 ? [ink.fern, ink.botanical] : [ink.sage, ink.moss]
        return (
          <Fragment key={i}>
            <Leaf t={t} at={[start, start + 0.26]} x={x} y={y} length={length} width={width} angle={along - 64} colors={colors} />
            <Leaf
              t={t}
              at={[start + 0.03, start + 0.29]}
              x={x}
              y={y}
              length={length * 0.94}
              width={width}
              angle={along + 64}
              colors={[colors[1], colors[0]]}
            />
          </Fragment>
        )
      })}
      <Disc t={t} at={[0.8, 1]} cx={112} cy={250} r={16}>
        <circle r={13} fill={ink.moss} />
        <circle cx={3} cy={-2} r={6} fill={ink.sage} />
      </Disc>
    </>
  )
}

export function Poppy({ t }: PlantProps) {
  const head: [number, number] = [268, 418]
  const angles = [-8, 64, 136, 208, 280]
  return (
    <>
      <Stem t={t} at={[0.2, 0.5]} curve={[[258, 780], [330, 680], [386, 560], [352, 612]]} base={7} tip={6} color={ink.fern} />
      <Piece
        t={t}
        at={[0.44, 0.64]}
        box={[330, 606, 44, 70]}
        origin={[22, 4]}
        rotate={-8}
        from={{ scale: 0, rotate: -30 }}
        ease={easeOutBack}
      >
        <ellipse cx={22} cy={36} rx={20} ry={32} fill={ink.sage} />
        <path d="M22 6 Q32 36 22 66 Q12 36 22 6 Z" fill={ink.pink} />
        <ellipse cx={30} cy={36} rx={8} ry={28} fill={ink.fern} />
      </Piece>
      <Stem t={t} at={[0, 0.42]} curve={[[250, 1000], [224, 800], [294, 620], [268, 430]]} base={10} tip={8} color={ink.fern} />
      <Leaf t={t} at={[0.14, 0.44]} x={246} y={912} length={210} width={72} angle={-144} colors={[ink.sage, ink.fern]} />
      <Leaf t={t} at={[0.22, 0.5]} x={254} y={836} length={186} width={62} angle={-34} colors={[ink.sageLight, ink.sage]} />
      {angles.map((angle, i) => {
        const start = 0.46 + i * 0.05
        const back = i === 2 || i === 3
        return (
          <Piece
            key={angle}
            t={t}
            at={[start, start + 0.3]}
            box={[head[0] - 100, head[1] - 168, 200, 168]}
            origin={[100, 168]}
            rotate={angle}
            from={{ scale: 0.12, rotate: -55 }}
            ease={easeOutBack}
          >
            <path d={fanPetal(200, 168)} fill={back ? ink.pinkDeep : ink.pink} />
            <path d={fanPetal(140, 118)} transform="translate(30 50)" fill={back ? ink.pink : ink.pinkSoft} />
          </Piece>
        )
      })}
      <Disc t={t} at={[0.74, 0.96]} cx={head[0]} cy={head[1]} r={58}>
        {ring(18, 48).map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={4.6} fill={ink.ink} />
        ))}
        <circle r={36} fill={ink.forest} />
        <circle r={18} fill={ink.sage} />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={-1.6} y={-17} width={3.2} height={34} rx={1.6} fill={ink.forest} transform={`rotate(${i * 22.5})`} />
        ))}
      </Disc>
    </>
  )
}

export function Foxglove({ t }: PlantProps) {
  const curve: Cubic = [[250, 1000], [264, 720], [234, 420], [246, 110]]
  const bells = 11
  return (
    <>
      <Leaf t={t} at={[0.02, 0.3]} x={250} y={968} length={236} width={92} angle={-164} colors={[ink.botanical, ink.forest]} />
      <Leaf t={t} at={[0.06, 0.34]} x={252} y={968} length={246} width={96} angle={-16} colors={[ink.botanical, ink.forest]} />
      <Stem t={t} at={[0, 0.52]} curve={curve} base={13} tip={4} color={ink.botanical} />
      <Leaf t={t} at={[0.1, 0.38]} x={248} y={950} length={200} width={80} angle={-132} colors={[ink.fern, ink.botanical]} />
      <Leaf t={t} at={[0.14, 0.42]} x={252} y={946} length={210} width={84} angle={-48} colors={[ink.fern, ink.botanical]} />
      <Leaf t={t} at={[0.22, 0.46]} x={256} y={770} length={120} width={40} angle={-36} colors={[ink.sage, ink.fern]} />
      <Leaf t={t} at={[0.28, 0.5]} x={250} y={640} length={104} width={36} angle={-148} colors={[ink.sage, ink.fern]} />
      {Array.from({ length: bells }, (_, i) => {
        const s = 0.36 + (i / (bells - 1)) * 0.56
        const [x, y] = cubicPoint(curve, s)
        const side = i % 2 ? 1 : -1
        const size = 1 - 0.5 * (i / (bells - 1))
        const start = 0.34 + i * 0.05
        if (i >= bells - 3) {
          return (
            <Disc key={i} t={t} at={[start, start + 0.16]} cx={x + side * 10} cy={y + 8} r={13 * size + 6}>
              <ellipse cx={0} cy={0} rx={9 * size + 3} ry={14 * size + 4} fill={i % 2 ? ink.pinkSoft : ink.fern} />
              <ellipse cx={-3} cy={-2} rx={4 * size + 2} ry={9 * size + 2} fill={i % 2 ? ink.blush : ink.sage} />
            </Disc>
          )
        }
        return (
          <Bell
            key={i}
            t={t}
            at={[start, start + 0.22]}
            x={x + side * 6}
            y={y - 4}
            w={70 * size}
            h={100 * size}
            angle={-side * 26}
            colors={
              i % 2
                ? { body: ink.blush, shade: ink.pinkSoft, mouth: ink.pinkDeep, spot: ink.pinkDark }
                : { body: ink.pinkSoft, shade: ink.pink, mouth: ink.pinkDark, spot: ink.blush }
            }
          />
        )
      })}
    </>
  )
}

/** A small seedling for quiet corners. */
export function Sprout({ t }: PlantProps) {
  return (
    <>
      <Stem t={t} at={[0, 0.5]} curve={[[250, 1000], [238, 830], [266, 690], [250, 560]]} base={13} tip={10} color={ink.botanical} />
      <Leaf t={t} at={[0.35, 0.8]} x={250} y={700} length={150} width={70} angle={-160} colors={[ink.fern, ink.moss]} />
      <Leaf t={t} at={[0.45, 0.9]} x={250} y={566} length={220} width={104} angle={-148} colors={[ink.sage, ink.fern]} />
      <Leaf t={t} at={[0.55, 1]} x={250} y={562} length={200} width={96} angle={-30} colors={[ink.sageLight, ink.sage]} />
    </>
  )
}

export const plants = {
  tulip: Tulip,
  daisy: Daisy,
  fern: Fern,
  poppy: Poppy,
  foxglove: Foxglove,
  sprout: Sprout,
} as const
