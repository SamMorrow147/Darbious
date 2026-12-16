import { bud, circle, curl, frame, leaf, needle, pen, ribbon, spline, type LeafLines, type P } from "./pen"

/**
 * Fine-line botanicals, drawn in code so every line can be traced on as you scroll.
 * Each stroke has its own window (`at`) inside the plant's 0..1 growth.
 */

export type Kind = "ink" | "fine" | "pencil"
export type Stroke = { d: string; at: [number, number]; kind: Kind; color?: string }
export type Wash = { d: string; at: [number, number]; fill: string; opacity?: number }
export type Art = { w: number; h: number; strokes: Stroke[]; washes: Wash[] }

export const washes = {
  petal: "#F8C3D8",
  rose: "#F5B8CF",
  lilac: "#DCCDEB",
  leaf: "#CDD6BD",
  sage: "#B7C3A3",
  cream: "#F1E6C6",
  bean: "#B9AE88",
}

type Range = [number, number]

/** The i-th of n overlapping windows across `range`; each lasts `overlap` steps. */
function stagger(range: Range, i: number, n: number, overlap = 3): Range {
  const step = (range[1] - range[0]) / (n - 1 + overlap)
  const start = range[0] + i * step
  return [start, start + overlap * step]
}

const after = ([a, b]: Range, from: number, to = 1): Range => [a + (b - a) * from, Math.min(1, a + (b - a) * to)]

class Sketch {
  strokes: Stroke[] = []
  washes: Wash[] = []
  constructor(
    public w: number,
    public h: number,
  ) {}
  ink(d: string, at: Range, kind: Kind = "ink", color?: string) {
    this.strokes.push({ d, at, kind, color })
    return this
  }
  wash(d: string, fill: string, at: Range, opacity?: number) {
    this.washes.push({ d, fill, at, opacity })
    return this
  }
  leaf(l: LeafLines, at: Range, fill?: string) {
    this.ink(l.outline, at)
    this.ink(l.midrib, after(at, 0.55, 1.35), "fine")
    l.veins.forEach((v, i) => this.ink(v, after(at, 0.75 + i * 0.06, 1.5), "fine"))
    if (fill) this.wash(l.outline, fill, after(at, 0.9, 2.2))
    return this
  }
  get art(): Art {
    const clamp = ([a, b]: Range): Range => [Math.max(0, Math.min(a, 0.99)), Math.max(0.01, Math.min(1, b))]
    return {
      w: this.w,
      h: this.h,
      strokes: this.strokes.map((s) => ({ ...s, at: clamp(s.at) })),
      washes: this.washes.map((s) => ({ ...s, at: clamp(s.at) })),
    }
  }
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/* ---------- lavender: three stems tied with twine ---------- */

function lavender(tied = true): Art {
  const s = new Sketch(500, 1000)
  const stems = [
    { pts: [[258, 1000], [262, 880], [262, 742], [252, 560], [236, 340], [226, 150], [230, 40]] as P[], spike: 0.5, buds: 9 },
    { pts: [[248, 994], [255, 870], [258, 746], [226, 630], [172, 520], [116, 420], [70, 352]] as P[], spike: 0.58, buds: 6 },
    { pts: [[270, 992], [268, 872], [266, 748], [290, 610], [322, 470], [350, 320], [366, 236]] as P[], spike: 0.6, buds: 6 },
  ]

  stems.forEach((stem, si) => {
    const line = spline(stem.pts)
    s.ink(line.d, [0.02 + si * 0.04, 0.34 + si * 0.04])

    // florets: pairs of little teardrops up the spike, smaller towards the tip
    const n = stem.buds
    for (let j = 0; j < n; j++) {
      const u = lerp(stem.spike, 0.975, j / (n - 1))
      const { p, a } = line.at(u)
      const size = lerp(40, 22, j / (n - 1))
      const at = stagger([0.38 + si * 0.03, 0.9], j, n, 2.5)
      const left = bud(p, a - 40, size, size * 0.42)
      const right = bud(p, a + 40, size * 0.95, size * 0.4)
      s.ink(left, at).ink(right, after(at, 0.2, 1.2))
      s.wash(left, washes.lilac, after(at, 0.8, 2)).wash(right, washes.lilac, after(at, 0.8, 2))
      if (j % 2 === 0) {
        const mid = bud(p, a, size * 0.8, size * 0.34)
        s.ink(mid, after(at, 0.35, 1.3), "fine")
      }
    }
    const tip = line.at(1)
    s.ink(bud(tip.p, tip.a, 20, 8), [0.84, 0.94])
  })

  // long narrow leaves flaring out from the lower stems
  const leaves: Array<[number, number, number, number, number, number]> = [
    // stem, u, angle offset, length, half width, bend
    [0, 0.36, -48, 190, 10, -0.12],
    [0, 0.44, 34, 150, 9, 0.1],
    [1, 0.42, -36, 170, 9, -0.14],
    [2, 0.4, 40, 160, 9, 0.14],
    [1, 0.3, -58, 130, 8, -0.1],
    [2, 0.5, 30, 120, 8, 0.12],
  ]
  leaves.forEach(([si, u, off, len, w, bend], i) => {
    const { p, a } = spline(stems[si].pts).at(u)
    const l = leaf(p, a + off, len, w, { bend })
    s.ink(l.outline, stagger([0.22, 0.6], i, leaves.length, 2.5))
    s.wash(l.outline, washes.leaf, stagger([0.55, 0.95], i, leaves.length, 2.5))
  })

  if (!tied) return s.art
  // twine: two wraps, a little bow and two tails
  s.ink(pen().M(240, 736).C(246, 726, 280, 726, 284, 736).C(280, 746, 246, 748, 240, 738).d, [0.86, 0.94], "fine")
  s.ink(pen().M(242, 752).C(250, 742, 282, 744, 286, 754).C(280, 762, 248, 762, 242, 754).d, [0.88, 0.96], "fine")
  s.ink(pen().M(262, 746).C(236, 722, 214, 744, 236, 756).C(246, 760, 256, 754, 262, 748).d, [0.9, 0.98])
  s.ink(pen().M(264, 746).C(292, 726, 312, 750, 288, 760).C(278, 762, 268, 756, 264, 748).d, [0.9, 0.98])
  s.ink(pen().M(258, 754).C(248, 800, 232, 830, 222, 870).d, [0.92, 1], "fine")
  s.ink(pen().M(268, 754).C(280, 796, 300, 824, 312, 852).d, [0.92, 1], "fine")
  return s.art
}

/* ---------- rosemary: two sprigs crossing ---------- */

function rosemary(): Art {
  const s = new Sketch(420, 1000)
  const sprigs: P[][] = [
    [[196, 1000], [204, 860], [214, 700], [228, 520], [242, 340], [250, 170], [248, 50]],
    [[238, 996], [226, 860], [206, 720], [178, 584], [148, 452], [126, 334], [118, 246]],
  ]
  sprigs.forEach((pts, si) => {
    const line = spline(pts)
    s.ink(line.d, [0.02 + si * 0.06, 0.36 + si * 0.06])
    const n = si === 0 ? 22 : 17
    for (let j = 0; j < n; j++) {
      const k = j / (n - 1)
      const u = lerp(0.26, 0.985, k)
      const { p, a } = line.at(u)
      const side = j % 2 === 0 ? -1 : 1
      const spread = lerp(34, 16, k) + ((j * 7) % 5)
      const len = lerp(118, 42, k)
      const d = needle(p, a + side * spread, len, lerp(7, 4.5, k), side * 0.07)
      const at = stagger([0.2 + si * 0.06, 0.94], j, n, 3)
      s.ink(d, at)
      s.wash(d, washes.sage, after(at, 0.85, 2.2))
    }
  })
  return s.art
}

/* ---------- a long-stemmed rose ---------- */

function rose(): Art {
  const s = new Sketch(520, 1000)
  const stem = spline([[262, 1000], [252, 900], [234, 780], [238, 640], [254, 520], [262, 420], [258, 322]])
  s.ink(stem.d, [0, 0.3])
  // a second line beside the stem gives it a little body
  s.ink(spline([[268, 996], [258, 900], [241, 780], [245, 640], [261, 520], [269, 420], [265, 330]]).d, [0.04, 0.34], "fine")

  // compound leaves: a petiole with three leaflets
  const compound = (u: number, dir: 1 | -1, reach: number, at: Range) => {
    const { p } = stem.at(u)
    const end: P = [p[0] + dir * reach, p[1] - reach * 0.62]
    const mid: P = [p[0] + dir * reach * 0.5, p[1] - reach * 0.22]
    const petiole = spline([p, mid, end])
    s.ink(petiole.d, [at[0], at[0] + 0.1], "fine")
    const tip = petiole.at(1)
    s.leaf(leaf(end, tip.a, 92, 32, { bend: dir * 0.06, veins: 6 }), after(at, 0.25, 0.75), washes.leaf)
    const side = petiole.at(0.55)
    s.leaf(leaf(side.p, side.a - 62, 76, 27, { bend: -0.08, veins: 4 }), after(at, 0.4, 0.9), washes.leaf)
    s.leaf(leaf(side.p, side.a + 62, 72, 26, { bend: 0.08, veins: 4 }), after(at, 0.5, 1), washes.leaf)
  }
  compound(0.4, 1, 150, [0.16, 0.5])
  compound(0.56, -1, 140, [0.22, 0.56])
  compound(0.24, -1, 96, [0.12, 0.42])

  // a small bud on its own side shoot
  const shoot = stem.at(0.3)
  const budEnd: P = [shoot.p[0] + 78, shoot.p[1] - 120]
  s.ink(spline([shoot.p, [shoot.p[0] + 40, shoot.p[1] - 50], budEnd]).d, [0.2, 0.32], "fine")
  const budLine = bud(budEnd, -70, 40, 13)
  s.ink(budLine, [0.3, 0.4]).wash(budLine, washes.rose, [0.4, 0.6])
  s.ink(leaf(budEnd, 110, 30, 7, { bend: 0.2 }).outline, [0.32, 0.4], "fine")
  s.ink(leaf(budEnd, 60, 28, 6, { bend: -0.2 }).outline, [0.33, 0.41], "fine")

  // the head, drawn around its centre
  const H = frame([258, 214], 0)
  const head = (d: (p: ReturnType<typeof pen>) => unknown, at: Range, kind: Kind = "ink") => {
    const p = pen(H)
    d(p)
    s.ink(p.d, at, kind)
    return p.d
  }
  // the wash follows the outer petals, not a circle
  const bloom = pen(H)
    .M(-58, -76)
    .C(-72, -104, -50, -124, -26, -118)
    .Q(-14, -106, 0, -102)
    .Q(18, -120, 36, -124)
    .C(66, -122, 80, -98, 62, -74)
    .C(98, -74, 124, -60, 134, -38)
    .Q(122, -34, 114, -24)
    .C(120, 14, 100, 70, 0, 100)
    .C(-100, 70, -118, 14, -112, -22)
    .Q(-120, -32, -132, -36)
    .C(-122, -58, -96, -72, -58, -76)
    .Z()
  s.wash(bloom.d, washes.petal, [0.78, 1])

  // sepals under the head
  ;[132, 104, 76, 48].forEach((a, i) => {
    const l = leaf([258, 302], a, i % 2 ? 58 : 74, 10, { bend: i < 2 ? 0.2 : -0.2 })
    s.ink(l.outline, stagger([0.3, 0.42], i, 4, 2), "ink")
  })

  // centre bud and the cup wrapped around it
  s.ink(curl([258, 160], 3, 19, 2, 200, 1, 0.7).d, [0.4, 0.48])
  head((p) => p.M(-6, -76).C(-36, -78, -42, -44, -22, -28), [0.44, 0.5])
  head((p) => p.M(4, -76).C(34, -80, 44, -46, 20, -28), [0.45, 0.51])
  head((p) => p.M(-30, -40).C(-18, -16, 18, -16, 32, -40), [0.47, 0.53])
  // second ring, rims flicking outward
  head((p) => p.M(-20, -86).C(-64, -98, -76, -44, -58, -16).C(-46, 4, -18, 8, 0, -4), [0.5, 0.58])
  head((p) => p.M(22, -88).C(66, -100, 80, -44, 60, -16).C(48, 4, 18, 8, 0, -4), [0.52, 0.6])
  head((p) => p.M(-20, -86).Q(-12, -94, -2, -92), [0.57, 0.61], "fine")
  head((p) => p.M(22, -88).Q(14, -96, 4, -94), [0.58, 0.62], "fine")
  // the big front petal, its edges rolled back
  head((p) => p.M(-64, -22).C(-58, 18, -20, 40, 10, 38).C(40, 36, 62, 10, 68, -22), [0.58, 0.66])
  head((p) => p.M(-64, -22).Q(-50, -6, -30, -12), [0.62, 0.68], "fine")
  // outer petals behind and to the sides
  head((p) => p.M(-58, -76).C(-72, -104, -50, -124, -26, -118).Q(-14, -106, -6, -100), [0.64, 0.7])
  head((p) => p.M(6, -100).Q(18, -120, 36, -124).C(66, -122, 80, -98, 62, -74), [0.65, 0.71])
  head((p) => p.M(-62, -62).C(-96, -72, -122, -58, -132, -36).Q(-120, -32, -112, -22).C(-118, 14, -96, 48, -44, 58), [0.68, 0.76])
  head((p) => p.M(64, -62).C(98, -74, 124, -60, 134, -38).Q(122, -34, 114, -24).C(120, 14, 98, 48, 46, 58), [0.7, 0.78])
  head((p) => p.M(-104, 26).C(-92, 74, -40, 94, -4, 100), [0.74, 0.8])
  head((p) => p.M(106, 26).C(94, 74, 42, 94, 6, 100), [0.75, 0.81])
  // soft petal lines
  head((p) => p.M(-104, -28).Q(-88, 2, -64, 22), [0.78, 0.86], "fine")
  head((p) => p.M(104, -28).Q(88, 2, 64, 22), [0.79, 0.87], "fine")
  head((p) => p.M(-34, 70).Q(0, 60, 34, 70), [0.8, 0.88], "fine")
  head((p) => p.M(-42, -100).Q(-30, -88, -24, -78), [0.81, 0.89], "fine")
  return s.art
}

/* ---------- tulips on a curling vine ---------- */

function tulipHead(s: Sketch, base: P, angle: number, h: number, w: number, at: Range) {
  const f = frame(base, angle)
  const left = pen(f).M(0, 0).C(h * 0.05, -w * 0.55, h * 0.7, -w * 0.62, h * 1.0, -w * 0.34).C(h * 0.76, -w * 0.2, h * 0.56, -w * 0.05, h * 0.5, w * 0.05).d
  const right = pen(f).M(0, 0).C(h * 0.05, w * 0.55, h * 0.7, w * 0.62, h * 1.0, w * 0.34).C(h * 0.76, w * 0.2, h * 0.56, w * 0.05, h * 0.5, -w * 0.05).d
  const middle = pen(f)
    .M(h * 0.14, -w * 0.3)
    .C(h * 0.6, -w * 0.36, h * 0.95, -w * 0.16, h * 1.04, 0)
    .C(h * 0.95, w * 0.16, h * 0.6, w * 0.36, h * 0.14, w * 0.3)
    .C(-h * 0.02, w * 0.16, -h * 0.02, -w * 0.16, h * 0.14, -w * 0.3).d
  const silhouette = pen(f)
    .M(0, 0)
    .C(h * 0.05, -w * 0.55, h * 0.7, -w * 0.62, h * 1.0, -w * 0.34)
    .L(h * 1.04, 0)
    .L(h * 1.0, w * 0.34)
    .C(h * 0.7, w * 0.62, h * 0.05, w * 0.55, 0, 0)
    .Z().d
  s.wash(silhouette, washes.petal, after(at, 0.8, 2))
  s.ink(middle, at)
  s.ink(left, after(at, 0.25, 1.15))
  s.ink(right, after(at, 0.35, 1.25))
  s.ink(pen(f).M(h * 0.24, 0).Q(h * 0.6, w * 0.04, h * 0.88, 0).d, after(at, 0.7, 1.5), "fine")
}

function tulipVine(): Art {
  const s = new Sketch(520, 1000)
  const stem = spline([[272, 1000], [264, 880], [232, 760], [222, 640], [258, 520], [300, 420], [292, 300], [254, 200], [238, 120]])
  s.ink(stem.d, [0, 0.36])
  const top = stem.at(1)
  tulipHead(s, top.p, top.a + 8, 92, 72, [0.5, 0.66])

  const branches: Array<{ u: number; to: P[]; head: [number, number, number]; at: Range }> = [
    { u: 0.24, to: [[150, 690], [96, 610]], head: [-6, 82, 64], at: [0.18, 0.62] },
    { u: 0.47, to: [[392, 520], [444, 440]], head: [4, 80, 62], at: [0.28, 0.72] },
    { u: 0.66, to: [[178, 400], [104, 378]], head: [-14, 76, 60], at: [0.36, 0.8] },
    { u: 0.8, to: [[372, 256], [430, 214]], head: [10, 66, 52], at: [0.44, 0.88] },
  ]
  branches.forEach((b) => {
    const start = stem.at(b.u).p
    const line = spline([start, ...b.to])
    s.ink(line.d, [b.at[0], b.at[0] + 0.14])
    const end = line.at(1)
    tulipHead(s, end.p, end.a + b.head[0], b.head[1], b.head[2], [b.at[0] + 0.16, b.at[1]])
  })

  // long blade leaves and tendrils
  const blades: Array<[number, number, number, number, number]> = [
    [0.08, -128, 210, 24, -0.2],
    [0.12, -58, 180, 22, 0.22],
    [0.36, -150, 140, 20, -0.18],
    [0.56, -30, 130, 18, 0.2],
    [0.74, -160, 110, 16, -0.2],
  ]
  blades.forEach(([u, a, len, w, bend], i) => {
    const { p } = stem.at(u)
    s.leaf(leaf(p, a, len, w, { bend }), stagger([0.12, 0.7], i, blades.length, 2.5), washes.leaf)
  })
  const tendrils: Array<[number, number, number]> = [
    [0.32, 1, 0.3],
    [0.6, -1, 0.42],
    [0.88, 1, 0.56],
  ]
  tendrils.forEach(([u, dir, t0]) => {
    const { p } = stem.at(u)
    const c: P = [p[0] + dir * 46, p[1] - 30]
    const spiral = curl(c, 6, 26, 1.3, dir > 0 ? 180 : 0, dir > 0 ? 1 : -1)
    s.ink(pen().M(p[0], p[1]).Q(p[0] + dir * 14, p[1] - 30, ...spiral.at(0).p).d, [t0, t0 + 0.06], "fine")
    s.ink(spiral.d, [t0 + 0.05, t0 + 0.16], "fine")
  })
  return s.art
}

/* ---------- a flowering vine that hangs in from the corner ---------- */

function blossom(s: Sketch, c: P, rot: number, size: number, at: Range) {
  for (let i = 0; i < 5; i++) {
    const a = rot + i * 72 + ((i * 13) % 9)
    const f = frame(c, a)
    const L = size * (0.95 + ((i * 7) % 3) * 0.04)
    const W = size * 0.52
    const outline = pen(f)
      .M(L * 0.16, -W * 0.24)
      .C(L * 0.3, -W * 1.1, L * 1.02, -W * 1.12, L * 1.0, -W * 0.12)
      .Q(L * 0.95, 0, L * 1.0, W * 0.12)
      .C(L * 1.02, W * 1.1, L * 0.3, W * 1.1, L * 0.16, W * 0.24).d
    const pat = stagger(at, i, 5, 2.2)
    s.wash(outline, washes.petal, after(at, 0.85, 1.8))
    s.ink(outline, pat)
    s.ink(pen(f).M(L * 0.28, -W * 0.08).Q(L * 0.5, -W * 0.22, L * 0.7, -W * 0.3).d, after(pat, 0.7, 1.4), "fine")
    s.ink(pen(f).M(L * 0.28, W * 0.1).Q(L * 0.48, W * 0.2, L * 0.62, W * 0.28).d, after(pat, 0.75, 1.45), "fine")
  }
  s.ink(circle(c, size * 0.17), after(at, 0.6, 0.9))
  s.ink(circle(c, size * 0.07), after(at, 0.7, 1), "fine")
}

function blossomVine(): Art {
  const s = new Sketch(1000, 660)
  const vine = spline([[1010, 36], [880, 18], [742, 44], [626, 112], [548, 212], [512, 332], [522, 452], [566, 560]])
  s.ink(vine.d, [0, 0.4])

  const flowers: Array<{ u: number; off: P; size: number; rot: number; at: Range }> = [
    { u: 0.14, off: [-10, -6], size: 44, rot: -20, at: [0.16, 0.42] },
    { u: 0.34, off: [-70, 44], size: 50, rot: 10, at: [0.26, 0.54] },
    { u: 0.58, off: [70, 30], size: 48, rot: -40, at: [0.36, 0.64] },
    { u: 0.84, off: [-74, 20], size: 46, rot: 30, at: [0.48, 0.76] },
  ]
  flowers.forEach((fl) => {
    const { p } = vine.at(fl.u)
    const c: P = [p[0] + fl.off[0], p[1] + fl.off[1]]
    s.ink(pen().M(p[0], p[1]).Q((p[0] + c[0]) / 2, p[1] + 10, c[0], c[1]).d, [fl.at[0] - 0.06, fl.at[0] + 0.04], "fine")
    blossom(s, c, fl.rot, fl.size, fl.at)
  })

  // buds on fine stems
  const sprigs: Array<{ u: number; to: P; at: number }> = [
    { u: 0.26, to: [790, 150], at: 0.3 },
    { u: 0.5, to: [670, 250], at: 0.4 },
    { u: 0.72, to: [440, 380], at: 0.5 },
  ]
  sprigs.forEach((sp) => {
    const { p } = vine.at(sp.u)
    const line = spline([p, [(p[0] + sp.to[0]) / 2 + 12, (p[1] + sp.to[1]) / 2 - 10], sp.to])
    s.ink(line.d, [sp.at, sp.at + 0.08], "fine")
    const end = line.at(1)
    const b1 = bud(sp.to, end.a, 26, 10)
    s.ink(b1, [sp.at + 0.06, sp.at + 0.14]).wash(b1, washes.rose, [sp.at + 0.12, sp.at + 0.28])
    const mid = line.at(0.6)
    const b2 = bud(mid.p, mid.a + 50, 18, 7)
    s.ink(b2, [sp.at + 0.08, sp.at + 0.16], "fine").wash(b2, washes.rose, [sp.at + 0.14, sp.at + 0.3])
  })

  // leaves along the vine
  const leaves: Array<[number, number, number]> = [
    [0.08, 60, 70],
    [0.2, -62, 64],
    [0.3, 58, 72],
    [0.44, -70, 66],
    [0.52, 64, 60],
    [0.66, -58, 70],
    [0.76, 60, 58],
    [0.92, -50, 62],
  ]
  leaves.forEach(([u, off, len], i) => {
    const { p, a } = vine.at(u)
    s.leaf(leaf(p, a + off, len, len * 0.3, { bend: off > 0 ? 0.08 : -0.08, veins: 3 }), stagger([0.1, 0.8], i, leaves.length, 2.5), washes.leaf)
  })

  // a few petals drifting down
  const drifting: Array<[number, number, number]> = [
    [420, 250, 30],
    [470, 520, -40],
    [640, 420, 70],
    [380, 610, 10],
  ]
  drifting.forEach(([x, y, a], i) => {
    const d = bud([x, y], a, 24, 11)
    s.ink(d, stagger([0.7, 0.98], i, 4, 2)).wash(d, washes.petal, stagger([0.8, 1], i, 4, 2))
  })
  return s.art
}

/* ---------- vanilla orchid lying across its bean ---------- */

function vanilla(): Art {
  const s = new Sketch(900, 420)
  // two pods; the front one ends in a little hook
  const beanA = ribbon(
    [[104, 296], [80, 284], [60, 300], [70, 326], [118, 338], [260, 326], [440, 306], [640, 290], [820, 306], [868, 318]],
    (u) => (u < 0.12 ? 7 : 6 + 16 * Math.sin(Math.min(1, (u - 0.12) * 1.2) * Math.PI)),
  )
  const beanB = ribbon([[150, 302], [320, 286], [520, 270], [700, 262], [764, 268]], (u) => 15 * Math.sin(u * Math.PI) + 3)
  s.wash(beanB, washes.bean, [0.55, 0.85]).ink(beanB, [0.06, 0.34])
  s.wash(beanA, washes.bean, [0.55, 0.85]).ink(beanA, [0, 0.34])
  s.ink(pen().M(150, 330).Q(320, 318, 520, 298).d, [0.3, 0.44], "fine")

  const c: P = [540, 232]
  // orchid parts: three narrow sepals behind, two broader petals, then the lip in front
  const part = (angle: number, len: number, w: number, bend: number, at: Range) => {
    const l = leaf(c, angle, len, w, { bend })
    const f = frame(c, angle)
    s.wash(l.outline, washes.cream, after(at, 0.9, 2))
    s.ink(l.outline, at)
    s.ink(pen(f).M(len * 0.18, -w * 0.12).Q(len * 0.5, -w * 0.32 + bend * len * 0.2, len * 0.78, -w * 0.18 + bend * len * 0.5).d, after(at, 0.6, 1.4), "fine")
    s.ink(pen(f).M(len * 0.2, w * 0.14).Q(len * 0.48, w * 0.3 + bend * len * 0.2, len * 0.7, w * 0.22 + bend * len * 0.45).d, after(at, 0.65, 1.45), "fine")
  }
  part(-168, 176, 22, 0.14, [0.3, 0.46])
  part(-84, 168, 22, -0.12, [0.34, 0.5])
  part(-6, 172, 22, 0.16, [0.38, 0.54])
  part(-132, 118, 34, -0.18, [0.46, 0.62])
  part(-40, 122, 34, 0.2, [0.5, 0.66])
  // the lip: a ruffled trumpet curling forward and down
  const lip = frame(c, 58)
  const lipD = pen(lip)
    .M(-6, -30)
    .C(30, -54, 84, -46, 100, -12)
    .Q(110, 0, 100, 10)
    .Q(108, 26, 90, 34)
    .Q(84, 52, 64, 46)
    .C(44, 54, 22, 44, 16, 28)
    .C(0, 30, -14, 8, -6, -30).d
  s.wash(lipD, washes.cream, [0.86, 1]).ink(lipD, [0.68, 0.84])
  s.ink(pen(lip).M(20, -16).Q(56, -24, 80, 0).d, [0.8, 0.9], "fine")
  s.ink(pen(lip).M(22, 4).Q(48, 6, 66, 26).d, [0.82, 0.92], "fine")
  s.ink(pen(lip).M(6, -8).Q(14, -2, 22, -4).d, [0.84, 0.94], "fine")
  // a closed bud lying along the bean
  s.leaf(leaf([400, 300], -172, 128, 22, { bend: -0.1, veins: 2 }), [0.22, 0.5], washes.leaf)
  return s.art
}

/* ---------- a paper pot, sketched ---------- */

/** A flower pot with a label, in a 240 x 200 box. Solid washes, so it reads on dark paper. */
function pot(body: string, rim: string): Art {
  const s = new Sketch(240, 200)
  const rimD = pen().M(16, 20).L(224, 20).Q(230, 20, 230, 26).L(230, 54).Q(230, 60, 224, 60).L(16, 60).Q(10, 60, 10, 54).L(10, 26).Q(10, 20, 16, 20).Z().d
  const bodyD = pen().M(26, 60).L(214, 60).L(190, 196).L(50, 196).Z().d
  const labelD = pen().M(84, 94).L(156, 94).Q(162, 94, 162, 100).L(162, 142).Q(162, 148, 156, 148).L(84, 148).Q(78, 148, 78, 142).L(78, 100).Q(78, 94, 84, 94).Z().d
  s.wash(bodyD, body, [0.2, 0.6], 1).wash(rimD, rim, [0.25, 0.65], 1).wash(labelD, "#FBF8F1", [0.45, 0.8], 1)
  // outlines in the section's ink; details in forest green, since they sit on the pot's color
  const detail = "#233C2D"
  s.ink(bodyD, [0, 0.4]).ink(rimD, [0.08, 0.45]).ink(labelD, [0.35, 0.65], "fine", detail)
  s.ink(bud([120, 128], -122, 20, 7), [0.55, 0.8], "fine", detail)
  s.ink(bud([120, 128], -58, 20, 7), [0.6, 0.85], "fine", detail)
  // a little shading down the right side
  s.ink("M182,74 L172,184 M196,74 L190,110", [0.6, 0.95], "fine", detail)
  s.ink("M24,60 L216,60", [0.4, 0.7], "fine", detail)
  return s.art
}

export const pots = {
  pink: pot("#F5A9C8", "#E68BB1"),
  canvas: pot("#F3EFE5", "#E6DCC6"),
  sage: pot("#ABB69A", "#869A70"),
}

export const botanicals = {
  lavender: lavender(),
  lavenderLoose: lavender(false),
  rosemary: rosemary(),
  rose: rose(),
  tulipVine: tulipVine(),
  blossomVine: blossomVine(),
  vanilla: vanilla(),
}

export type BotanicalKind = keyof typeof botanicals
