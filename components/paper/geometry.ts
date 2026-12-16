/**
 * Shape helpers for the cut-paper illustrations.
 * Every shape is a filled path, never a stroke, so it reads as cut paper.
 */

export type Point = [number, number]
export type Cubic = [Point, Point, Point, Point]

const round = (value: number) => Math.round(value * 10) / 10

export function cubicPoint([p0, p1, p2, p3]: Cubic, t: number): Point {
  const k = 1 - t
  const a = k * k * k
  const b = 3 * k * k * t
  const c = 3 * k * t * t
  const d = t * t * t
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
  ]
}

/** Direction of travel along the curve, in degrees (0 = right, -90 = up). */
export function cubicAngle([p0, p1, p2, p3]: Cubic, t: number) {
  const k = 1 - t
  const dx = 3 * k * k * (p1[0] - p0[0]) + 6 * k * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0])
  const dy = 3 * k * k * (p1[1] - p0[1]) + 6 * k * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])
  return (Math.atan2(dy, dx) * 180) / Math.PI
}

/**
 * A tapered paper strip that follows a cubic curve.
 * Returns the path in its own box so it can be placed as a single piece.
 */
export function stemShape(curve: Cubic, baseWidth: number, tipWidth: number, samples = 30) {
  const left: Point[] = []
  const right: Point[] = []
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const [x, y] = cubicPoint(curve, t)
    const angle = (cubicAngle(curve, t) * Math.PI) / 180
    const half = (baseWidth + (tipWidth - baseWidth) * t) / 2
    const nx = -Math.sin(angle) * half
    const ny = Math.cos(angle) * half
    left.push([x + nx, y + ny])
    right.push([x - nx, y - ny])
  }
  const all = [...left, ...right]
  const pad = 2
  const minX = Math.min(...all.map((p) => p[0])) - pad
  const minY = Math.min(...all.map((p) => p[1])) - pad
  const maxX = Math.max(...all.map((p) => p[0])) + pad
  const maxY = Math.max(...all.map((p) => p[1])) + pad
  const local = (p: Point) => `${round(p[0] - minX)} ${round(p[1] - minY)}`
  const tip = cubicPoint(curve, 1)
  const tipAngle = (cubicAngle(curve, 1) * Math.PI) / 180
  const capReach = tipWidth * 0.7
  const cap: Point = [tip[0] + Math.cos(tipAngle) * capReach, tip[1] + Math.sin(tipAngle) * capReach]
  const d = [
    `M${local(left[0])}`,
    ...left.slice(1).map((p) => `L${local(p)}`),
    `Q${local(cap)} ${local(right[right.length - 1])}`,
    ...right
      .slice(0, -1)
      .reverse()
      .map((p) => `L${local(p)}`),
    "Z",
  ].join(" ")

  return {
    d,
    box: [minX, minY, maxX - minX, maxY - minY] as [number, number, number, number],
    base: [curve[0][0] - minX, curve[0][1] - minY] as Point,
  }
}

/** A leaf pointing right from (0, width / 2), split along the midrib like folded paper. */
export function leafHalves(length: number, width: number) {
  const c = width / 2
  const L = length
  const W = width
  return {
    upper: `M0 ${c} C${round(L * 0.22)} ${round(c - W * 0.72)} ${round(L * 0.68)} ${round(c - W * 0.66)} ${L} ${c} Z`,
    lower: `M0 ${c} C${round(L * 0.3)} ${round(c + W * 0.68)} ${round(L * 0.74)} ${round(c + W * 0.5)} ${L} ${c} Z`,
  }
}

/** A petal pointing up from its base at (w / 2, h), split down the middle. */
export function petalHalves(w: number, h: number, tip: "round" | "point" = "round") {
  const m = w / 2
  const shoulder = tip === "round" ? 0.04 : 0.24
  const side = tip === "round" ? -0.04 : -0.12
  return {
    left: `M${m} ${h} C${round(w * side)} ${round(h * 0.68)} ${round(w * 0.04)} ${round(h * shoulder)} ${m} 0 Z`,
    right: `M${m} ${h} C${round(w * (1 - side))} ${round(h * 0.68)} ${round(w * 0.96)} ${round(h * shoulder)} ${m} 0 Z`,
  }
}

/** A broad poppy petal with a softly ruffled edge, base at (w / 2, h). */
export function fanPetal(w: number, h: number) {
  const m = w / 2
  return `M${m} ${h} C${round(-w * 0.22)} ${round(h * 0.62)} ${round(-w * 0.02)} ${round(h * 0.02)} ${round(w * 0.3)} ${round(h * 0.05)} Q${m} ${round(h * 0.16)} ${round(w * 0.7)} ${round(h * 0.04)} C${round(w * 1.02)} ${round(h * 0.02)} ${round(w * 1.22)} ${round(h * 0.62)} ${m} ${h} Z`
}

/** A hanging bell flower, anchored at its top centre (w / 2, 0). */
export function bellShape(w: number, h: number) {
  return {
    body: `M${round(w * 0.36)} 0 L${round(w * 0.64)} 0 C${round(w * 0.8)} ${round(h * 0.34)} ${round(w * 1.04)} ${round(h * 0.7)} ${w} ${h} Q${round(w / 2)} ${round(h * 0.84)} 0 ${h} C${round(-w * 0.04)} ${round(h * 0.7)} ${round(w * 0.2)} ${round(h * 0.34)} ${round(w * 0.36)} 0 Z`,
    shade: `M${round(w / 2)} 0 L${round(w * 0.64)} 0 C${round(w * 0.8)} ${round(h * 0.34)} ${round(w * 1.04)} ${round(h * 0.7)} ${w} ${h} Q${round(w * 0.75)} ${round(h * 0.88)} ${round(w / 2)} ${round(h * 0.86)} Z`,
  }
}

/** Points evenly spaced on a circle. */
export function ring(count: number, radius: number, offset = 0): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const a = ((i / count) * 360 + offset) * (Math.PI / 180)
    return [round(Math.cos(a) * radius), round(Math.sin(a) * radius)] as Point
  })
}
