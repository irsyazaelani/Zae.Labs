/**
 * Turns one solid shape (a logo letter) into another (a character of the page)
 * by blending their distance fields, so there is only ever a single, sharp
 * outline on screen instead of two shapes fading through each other.
 */

const PAD = 4 // canvas pixels around the shape
const FAR = 1e20
export const MORPH_FRAMES = 18

export interface LetterMorph {
  /** Window onto one frame of `strip`. */
  el: HTMLDivElement
  /** All in-between shapes side by side, so playing them is a plain slide the GPU can do. */
  strip: HTMLCanvasElement
  /** Size of one frame in canvas pixels. */
  width: number
  height: number
  /** Canvas pixels per CSS pixel at the final size. */
  ratio: number
  /** Visible ink in CSS pixels at the final size: x from the text origin, y from the baseline. */
  ink: { x: number; y: number; w: number; h: number }
}

export interface LetterMorphOptions {
  char: string
  /** CSS font shorthand without the size, split around it. */
  font: { style: string; weight: string; family: string; size: number }
  ratio: number
  path: Path2D
  /** Ink bounds of `path` in its own units. */
  box: number[]
  from: number[]
  to: number[]
}

/** One pass of the exact squared distance transform (Felzenszwalb & Huttenlocher). */
function pass(grid: Float64Array, offset: number, stride: number, n: number, f: Float64Array, v: Uint16Array, z: Float64Array) {
  v[0] = 0
  z[0] = -FAR
  z[1] = FAR
  f[0] = grid[offset]
  for (let q = 1, k = 0, s = 0; q < n; q++) {
    f[q] = grid[offset + q * stride]
    do {
      const r = v[k]
      s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2
    } while (s <= z[k] && --k > -1)
    k++
    v[k] = q
    z[k] = s
    z[k + 1] = FAR
  }
  for (let q = 0, k = 0; q < n; q++) {
    while (z[k + 1] < q) k++
    const r = v[k]
    grid[offset + q * stride] = f[r] + (q - r) * (q - r)
  }
}

/** Signed distance to the outline in pixels, positive inside. */
function distance(alpha: Uint8ClampedArray, w: number, h: number) {
  const out = new Float64Array(w * h)
  const inn = new Float64Array(w * h)
  for (let i = 0; i < out.length; i++) {
    const a = alpha[i * 4 + 3] / 255
    const d = 0.5 - a
    out[i] = a === 1 ? 0 : a === 0 ? FAR : Math.max(0, d) ** 2
    inn[i] = a === 1 ? FAR : a === 0 ? 0 : Math.max(0, -d) ** 2
  }
  const n = Math.max(w, h)
  const f = new Float64Array(n)
  const v = new Uint16Array(n)
  const z = new Float64Array(n + 1)
  for (const grid of [out, inn]) {
    for (let x = 0; x < w; x++) pass(grid, x, w, h, f, v, z)
    for (let y = 0; y < h; y++) pass(grid, y * w, 1, w, f, v, z)
  }
  const field = new Float32Array(w * h)
  for (let i = 0; i < field.length; i++) field[i] = Math.sqrt(inn[i]) - Math.sqrt(out[i])
  return field
}

function surface(w: number, h: number, willReadFrequently = true) {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  return { canvas, pen: canvas.getContext("2d", { willReadFrequently }) }
}

export function createLetterMorph({ char, font, ratio, path, box, from, to }: LetterMorphOptions): LetterMorph | null {
  // Draw the page character big and find its real ink bounds.
  const size = font.size * ratio
  const probe = surface(Math.ceil(size * 1.6), Math.ceil(size * 1.8))
  if (!probe.pen) return null
  const ox = Math.round(size * 0.3)
  const oy = Math.round(size * 1.3)
  probe.pen.font = `${font.style} ${font.weight} ${size}px ${font.family}`
  probe.pen.fillText(char, ox, oy)
  const pw = probe.canvas.width
  const ph = probe.canvas.height
  const all = probe.pen.getImageData(0, 0, pw, ph).data
  let x0 = pw, y0 = ph, x1 = -1, y1 = -1
  for (let y = 0; y < ph; y++) {
    for (let x = 0; x < pw; x++) {
      if (all[(y * pw + x) * 4 + 3] > 127) {
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
    }
  }
  if (x1 < 0) return null
  const iw = x1 - x0 + 1
  const ih = y1 - y0 + 1
  const w = iw + PAD * 2
  const h = ih + PAD * 2

  const goal = probe.pen.getImageData(x0 - PAD, y0 - PAD, w, h).data
  const { pen } = surface(w, h)
  if (!pen) return null
  pen.translate(PAD, PAD)
  pen.scale(iw / box[2], ih / box[3])
  pen.translate(-box[0], -box[1])
  pen.fill(path, "evenodd")
  pen.setTransform(1, 0, 0, 1, 0, 0)
  const start = pen.getImageData(0, 0, w, h).data

  const a = distance(start, w, h)
  const b = distance(goal, w, h)
  // Pixels deep inside or far outside both shapes never change.
  const busy: number[] = []
  const image = pen.createImageData(w, h)
  const px = image.data
  for (let i = 0; i < a.length; i++) {
    if (a[i] > 1 && b[i] > 1) px[i * 4 + 3] = 255
    else if (!(a[i] < -1 && b[i] < -1)) busy.push(i)
  }

  const { canvas: strip, pen: ink } = surface(w * MORPH_FRAMES, h, false)
  if (!ink) return null
  for (let n = 0; n < MORPH_FRAMES; n++) {
    const t = n / (MORPH_FRAMES - 1)
    const [red, green, blue] = from.map((c, k) => c + (to[k] - c) * t)
    for (let i = 0; i < px.length; i += 4) {
      px[i] = red
      px[i + 1] = green
      px[i + 2] = blue
    }
    for (const i of busy) {
      px[i * 4 + 3] = t === 0 ? start[i * 4 + 3] : t === 1 ? goal[i * 4 + 3] : (a[i] + (b[i] - a[i]) * t + 0.5) * 255
    }
    ink.putImageData(image, n * w, 0)
  }

  const el = document.createElement("div")
  el.style.cssText = `position:absolute;overflow:hidden;width:${w / ratio}px;height:${h / ratio}px;transform-origin:0 0;will-change:transform`
  strip.style.cssText = `display:block;max-width:none;width:${(w * MORPH_FRAMES) / ratio}px;height:${h / ratio}px;will-change:transform`
  el.append(strip)

  return {
    el,
    strip,
    width: w,
    height: h,
    ratio,
    ink: { x: (x0 - ox) / ratio, y: (y0 - oy) / ratio, w: iw / ratio, h: ih / ratio },
  }
}

export const MORPH_PAD = PAD
