import * as React from "react"
import { useSong } from "@/components/ui/song-themes"

// Every song has a sheet of 12 positions. Its brightness is the size of the dot in that place.
const FRAMES = 12
const COLS = 100
const ROWS = 74
const BEATS = 1.15 // wing beats per second
const REACH = 9 // how far the pointer pushes the dots away, in cells
const FRAME_MS = 1000 / 31

const sheets = new Map<string, Promise<Float32Array[]>>()
function loadSheet(src: string) {
  const known = sheets.get(src)
  if (known) return known
  const sheet = (async () => {
    const img = new Image()
    img.src = src
    await img.decode()
    const canvas = document.createElement("canvas")
    canvas.width = COLS * FRAMES
    canvas.height = ROWS
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return []
    ctx.drawImage(img, 0, 0)
    return Array.from({ length: FRAMES }, (_, f) => {
      const { data } = ctx.getImageData(f * COLS, 0, COLS, ROWS)
      return Float32Array.from({ length: COLS * ROWS }, (_, i) => Math.sqrt(data[i * 4] / 255) * 0.56)
    })
  })().catch(() => {
    sheets.delete(src)
    return []
  })
  sheets.set(src, sheet)
  return sheet
}

/** The craft of the song made of dots: it beats its wings or turns its blades and scatters around the pointer. */
export function DotOrnithopter({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const song = useSong()

  React.useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const pointer = { x: 0, y: 0, power: 0, goal: 0 }
    let frames: Float32Array[] = []
    let raf = 0
    let last = 0
    let visible = false
    let gone = false

    const draw = (now: number) => {
      const cell = canvas.width / COLS
      const at = (((now / 1000) * BEATS) % 1) * FRAMES
      const a = frames[Math.floor(at)]
      const b = frames[(Math.floor(at) + 1) % FRAMES]
      const mix = at % 1
      pointer.power += (pointer.goal - pointer.power) * 0.14
      const wings = new Path2D()
      const body = new Path2D()
      for (let y = 0, i = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++, i++) {
          const r = a[i] + (b[i] - a[i]) * mix
          if (r < 0.1) continue
          let px = x + 0.5
          let py = y + 0.5
          if (pointer.power > 0.01) {
            const dx = px - pointer.x
            const dy = py - pointer.y
            const d = Math.hypot(dx, dy) || 1
            if (d < REACH) {
              const push = ((1 - d / REACH) ** 2 * REACH * 0.7 * pointer.power) / d
              px += dx * push
              py += dy * push
            }
          }
          const path = Math.abs(x + 0.5 - COLS / 2) > 5 ? wings : body
          path.moveTo((px + r) * cell, py * cell)
          path.arc(px * cell, py * cell, r * cell, 0, 6.2832)
        }
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = song.accent
      ctx.fill(wings)
      ctx.fillStyle = song.vars.ink
      ctx.fill(body)
    }
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (now - last < FRAME_MS) return
      last = now
      draw(now)
    }
    const sync = () => {
      cancelAnimationFrame(raf)
      if (gone || !visible || !frames.length) return
      if (calm) draw(0)
      else raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible || frames.length) return sync()
      canvas.width = Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1))
      canvas.height = Math.round((canvas.width * ROWS) / COLS)
      void loadSheet(song.dots).then((loaded) => {
        frames = loaded
        sync()
      })
    }, { rootMargin: "120px" })
    io.observe(canvas)

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = ((e.clientX - box.left) / box.width) * COLS
      pointer.y = ((e.clientY - box.top) / box.height) * ROWS
      pointer.goal = 1
    }
    const leave = () => void (pointer.goal = 0)
    if (!calm) {
      canvas.addEventListener("pointermove", move)
      canvas.addEventListener("pointerleave", leave)
    }
    return () => {
      gone = true
      cancelAnimationFrame(raf)
      io.disconnect()
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerleave", leave)
    }
  }, [song])

  return <canvas ref={ref} aria-hidden="true" className={className} style={{ display: "block", width: "100%", aspectRatio: `${COLS} / ${ROWS}`, ...style }} />
}
