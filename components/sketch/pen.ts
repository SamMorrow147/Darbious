/**
 * A tiny pen for line drawings. Every helper returns SVG path data, drawn as single
 * outlines (no fills), so each line can be traced on with stroke-dashoffset.
 */

export type P = readonly [number, number]

const fmt = (v: number) => String(Math.round(v * 10) / 10)

/** A local drawing frame: x runs along `angle` (degrees, SVG coords), y runs across it. */
export type Frame = { o: P; a: number; s: number; m: 1 | -1 }

export function frame(o: P, angle: number, scale = 1, mirror = false): Frame {
  return { o, a: angle, s: scale, m: mirror ? -1 : 1 }
}

const world = frame([0, 0], 0)

export function map(f: Frame, x: number, y: number): P {
  const r = (f.a * Math.PI) / 180
  const c = Math.cos(r)
  const s = Math.sin(r)
  const yy = y * f.m
  return [f.o[0] + (x * c - yy * s) * f.s, f.o[1] + (x * s + yy * c) * f.s]
}

export class Pen {
  private parts: string[] = []
  constructor(private f: Frame = world) {}
  private p(x: number, y: number) {
    const [a, b] = map(this.f, x, y)
    return `${fmt(a)},${fmt(b)}`
  }
  M(x: number, y: number) {
    this.parts.push(`M${this.p(x, y)}`)
    return this
  }
  L(x: number, y: number) {
    this.parts.push(`L${this.p(x, y)}`)
    return this
  }
  Q(x1: number, y1: number, x: number, y: number) {
    this.parts.push(`Q${this.p(x1, y1)} ${this.p(x, y)}`)
    return this
  }
  C(x1: number, y1: number, x2: number, y2: number, x: number, y: number) {
    this.parts.push(`C${this.p(x1, y1)} ${this.p(x2, y2)} ${this.p(x, y)}`)
    return this
  }
  Z() {
    this.parts.push("Z")
    return this
  }
  get d() {
    return this.parts.join("")
  }
}

export const pen = (f?: Frame) => new Pen(f)

/* ---------- smooth curves through points ---------- */

type Sample = { p: P; len: number }

export type Spline = {
  d: string
  /** Point and heading (degrees) at a fraction of the curve's length. */
  at: (u: number) => { p: P; a: number }
}

function cubicAt(p0: P, c1: P, c2: P, p1: P, t: number): P {
  const k = 1 - t
  return [
    k * k * k * p0[0] + 3 * k * k * t * c1[0] + 3 * k * t * t * c2[0] + t * t * t * p1[0],
    k * k * k * p0[1] + 3 * k * k * t * c1[1] + 3 * k * t * t * c2[1] + t * t * t * p1[1],
  ]
}

/** Catmull-Rom through `points`, as cubic beziers. */
export function spline(points: P[], tension = 1, closed = false): Spline {
  const pts = points
  const count = closed ? pts.length : pts.length - 1
  const get = (i: number) => (closed ? pts[(i + pts.length) % pts.length] : pts[Math.max(0, Math.min(pts.length - 1, i))])
  let d = `M${fmt(pts[0][0])},${fmt(pts[0][1])}`
  const samples: Sample[] = [{ p: pts[0], len: 0 }]
  for (let i = 0; i < count; i++) {
    const p0 = get(i - 1)
    const p1 = get(i)
    const p2 = get(i + 1)
    const p3 = get(i + 2)
    const c1: P = [p1[0] + ((p2[0] - p0[0]) / 6) * tension, p1[1] + ((p2[1] - p0[1]) / 6) * tension]
    const c2: P = [p2[0] - ((p3[0] - p1[0]) / 6) * tension, p2[1] - ((p3[1] - p1[1]) / 6) * tension]
    d += `C${fmt(c1[0])},${fmt(c1[1])} ${fmt(c2[0])},${fmt(c2[1])} ${fmt(p2[0])},${fmt(p2[1])}`
    for (let s = 1; s <= 24; s++) {
      const p = cubicAt(p1, c1, c2, p2, s / 24)
      const last = samples[samples.length - 1]
      samples.push({ p, len: last.len + Math.hypot(p[0] - last.p[0], p[1] - last.p[1]) })
    }
  }
  if (closed) d += "Z"
  const total = samples[samples.length - 1].len
  const at = (u: number) => {
    const target = Math.max(0, Math.min(1, u)) * total
    let i = 1
    while (i < samples.length - 1 && samples[i].len < target) i++
    const a = samples[i - 1]
    const b = samples[i]
    const k = b.len === a.len ? 0 : (target - a.len) / (b.len - a.len)
    const p: P = [a.p[0] + (b.p[0] - a.p[0]) * k, a.p[1] + (b.p[1] - a.p[1]) * k]
    return { p, a: (Math.atan2(b.p[1] - a.p[1], b.p[0] - a.p[0]) * 180) / Math.PI }
  }
  return { d, at }
}

/** A closed outline around a centre line, `width(u)` wide at each point (half on each side). */
export function ribbon(points: P[], width: (u: number) => number, steps = 28) {
  const line = spline(points)
  const left: P[] = []
  const right: P[] = []
  for (let i = 0; i <= steps; i++) {
    const u = i / steps
    const { p, a } = line.at(u)
    const r = ((a + 90) * Math.PI) / 180
    const w = width(u) / 2
    left.push([p[0] + Math.cos(r) * w, p[1] + Math.sin(r) * w])
    right.push([p[0] - Math.cos(r) * w, p[1] - Math.sin(r) * w])
  }
  return spline([...left, ...right.reverse()], 1, true).d
}

/* ---------- botanical parts ---------- */

export type LeafLines = { outline: string; midrib: string; veins: string[] }

/**
 * An almond leaf from `base`, pointing along `angle`.
 * `bend` curls the tip sideways (fraction of length), `w` is the half width.
 */
export function leaf(
  base: P,
  angle: number,
  len: number,
  w: number,
  o: { bend?: number; mirror?: boolean; veins?: number } = {},
): LeafLines {
  const f = frame(base, angle, 1, o.mirror)
  const b = (o.bend ?? 0.08) * len
  const outline = pen(f)
    .M(0, 0)
    .C(len * 0.2, -w * 1.1, len * 0.62, -w * 1.0 + b * 0.45, len, b)
    .C(len * 0.68, w * 0.8 + b * 0.6, len * 0.24, w * 1.05 + b * 0.08, 0, 0).d
  const rib = (x: number) => b * Math.pow(x / len, 1.8)
  const midrib = pen(f).M(len * 0.05, 0).Q(len * 0.55, rib(len * 0.3), len * 0.88, rib(len * 0.88)).d
  const veins: string[] = []
  const count = o.veins ?? 0
  for (let i = 0; i < count; i++) {
    const u = 0.22 + (i / Math.max(1, count)) * 0.55
    const x = len * u
    const span = w * (0.78 - u * 0.35)
    const side = i % 2 === 0 ? -1 : 1
    veins.push(pen(f).M(x, rib(x)).Q(x + len * 0.06, rib(x) + side * span * 0.55, x + len * 0.15, rib(x + len * 0.15) + side * span).d)
  }
  return { outline, midrib, veins }
}

/** A narrow needle leaf (rosemary), as one closed outline. */
export function needle(base: P, angle: number, len: number, w: number, bend = 0.06, mirror = false) {
  const f = frame(base, angle, 1, mirror)
  const b = bend * len
  return pen(f)
    .M(0, 0)
    .C(len * 0.25, -w, len * 0.75, -w * 0.8 + b * 0.6, len, b)
    .C(len * 0.75, w * 0.8 + b * 0.6, len * 0.25, w, 0, 0).d
}

/** A small teardrop bud. */
export function bud(base: P, angle: number, len: number, w: number) {
  const f = frame(base, angle)
  return pen(f)
    .M(0, 0)
    .C(len * 0.15, -w * 1.15, len * 0.95, -w * 1.0, len, 0)
    .C(len * 0.95, w * 1.0, len * 0.15, w * 1.15, 0, 0).d
}

/** A circle as path data, so it can be traced too. */
export function circle(c: P, r: number, start = -90) {
  const a = (start * Math.PI) / 180
  const x = c[0] + Math.cos(a) * r
  const y = c[1] + Math.sin(a) * r
  const x2 = c[0] - Math.cos(a) * r
  const y2 = c[1] - Math.sin(a) * r
  return `M${fmt(x)},${fmt(y)}A${fmt(r)},${fmt(r)} 0 1 1 ${fmt(x2)},${fmt(y2)}A${fmt(r)},${fmt(r)} 0 1 1 ${fmt(x)},${fmt(y)}`
}

/** A loose spiral (tendril curl). */
export function curl(c: P, r0: number, r1: number, turns: number, start: number, dir: 1 | -1 = 1, squash = 1) {
  const pts: P[] = []
  const steps = Math.max(8, Math.round(turns * 14))
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = ((start + dir * t * turns * 360) * Math.PI) / 180
    const r = r0 + (r1 - r0) * t
    pts.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r * squash])
  }
  return spline(pts.reverse())
}
