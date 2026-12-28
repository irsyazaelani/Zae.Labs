import * as React from "react"

import { suitSrc, useSong } from "./song-themes"

// Where the suit pictures lie on the 4:5 portrait, in percent of its box.
const BOX = { left: 40.222, top: 45.173, width: 59.778, height: 58.474 }

/** A blot with a ragged rim, so the change creeps over the cloth instead of being a neat circle. */
function makeBlot(size: number, seed: number) {
  const c = document.createElement("canvas")
  c.width = c.height = size
  const ctx = c.getContext("2d")
  if (!ctx) return c
  const r = size / 2
  const at = (a: number, k: number) =>
    k * r * (0.8 + 0.09 * Math.sin(a * 3 + seed) + 0.06 * Math.sin(a * 7 + seed * 2.3) + 0.04 * Math.sin(a * 13 + seed * 4.1))
  // Stacked outlines make the soft edge.
  for (let i = 0; i < 12; i++) {
    ctx.beginPath()
    for (let j = 0; j <= 90; j++) {
      const a = (j / 90) * Math.PI * 2
      const d = at(a, 1 - i * 0.022)
      ctx.lineTo(r + Math.cos(a) * d, r + Math.sin(a) * d)
    }
    ctx.fillStyle = "rgba(255,255,255,.2)"
    ctx.fill()
  }
  return c
}

/**
 * Lies over the portrait: around the pointer the shirt turns into the outfit of the
 * song that is chosen and turns back a moment after the pointer has moved on. Without a
 * pointer the change wanders over the shirt by itself: once for each song with a mouse,
 * repeatedly on phones.
 */
export function SuitReveal() {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const change = React.useRef<(src: string) => void>()
  const song = useSong()

  React.useEffect(() => {
    const el = canvas.current
    const host = el?.parentElement?.parentElement
    const ctx = el?.getContext("2d")
    if (!el || !host || !ctx) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const touch = window.matchMedia("(hover: none)").matches

    // The outfit that is wanted, and the one that is loaded or on its way.
    let wanted = "", asked = "", suit = new Image()
    const layer = () => document.createElement("canvas").getContext("2d")!
    // The changed area, its slightly larger glowing rim, and a sheet to put them together.
    const area = layer(), rim = layer(), sheet = layer()
    const blots = [1, 4, 9].map((s) => makeBlot(256, s))
    let w = 0, h = 0, ready = false, visible = false
    let raf = 0, last = 0, size = 0
    let x = 0, y = 0, tx = 0, ty = 0
    let over = false
    let tour = -1, tours = 0, wait = 0

    const resize = () => {
      const box = el.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const nw = Math.round(el.offsetWidth * dpr), nh = Math.round(el.offsetHeight * dpr)
      if (!box.width || (nw === w && nh === h)) return
      w = nw; h = nh
      for (const c of [el, area.canvas, rim.canvas, sheet.canvas]) { c.width = w; c.height = h }
    }

    const stamp = (c: CanvasRenderingContext2D, d: number, k: number, now: number) => {
      const b = blots[Math.floor(now / 90) % blots.length]
      c.save()
      c.translate(x, y)
      c.rotate(now / 2600 + k)
      c.globalAlpha = 0.55
      c.drawImage(b, -d, -d, d * 2, d * 2)
      c.restore()
    }

    const fade = (c: CanvasRenderingContext2D, k: number) => {
      c.globalCompositeOperation = "destination-out"
      c.fillStyle = `rgba(0,0,0,${k})`
      c.fillRect(0, 0, w, h)
      c.globalCompositeOperation = "source-over"
    }

    const wipe = () => {
      for (const c of [ctx, area, rim]) c.clearRect(0, 0, w, h)
    }

    let quiet = 0
    const frame = (now: number) => {
      raf = 0
      const dt = Math.min(48, now - last || 16)
      last = now
      const step = dt / 16.7

      if (tour >= 0) {
        // A slow pass: collar, near shoulder, down the arm, back over the chest.
        tour += dt / 5200
        const t = Math.min(1, tour)
        const a = t * Math.PI * 2
        tx = w * (0.56 + 0.28 * Math.sin(a - 0.9))
        ty = h * (0.3 + 0.15 * Math.sin(a * 2 - 0.4))
        if (tour >= 1) { tour = -1; plan(touch ? 4200 : 0) }
      }
      const active = over || tour >= 0
      const ease = 1 - Math.pow(0.8, step)
      x += (tx - x) * ease
      y += (ty - y) * ease
      size += ((active ? 1 : 0) - size) * (1 - Math.pow(active ? 0.86 : 0.8, step))

      fade(area, 1 - Math.pow(0.93, step))
      fade(rim, 1 - Math.pow(0.9, step))
      if (size > 0.03) {
        const d = w * 0.27 * size
        stamp(area, d, 0, now)
        stamp(rim, d * 1.13, 1.7, now)
        quiet = 0
      } else quiet += dt

      // Nothing left to see: wipe the last traces and stop drawing.
      if (quiet > 1100) return wipe()
      ctx.clearRect(0, 0, w, h)
      const put = (mask: CanvasRenderingContext2D, paint: () => void) => {
        sheet.globalCompositeOperation = "copy"
        sheet.drawImage(suit, 0, 0, w, h)
        sheet.globalCompositeOperation = "destination-in"
        sheet.drawImage(mask.canvas, 0, 0)
        paint()
        ctx.drawImage(sheet.canvas, 0, 0)
      }
      put(rim, () => {
        const g = sheet.createRadialGradient(x, y, 0, x, y, w * 0.34)
        g.addColorStop(0, "rgba(255,214,140,.95)")
        g.addColorStop(1, "rgba(255,120,40,.9)")
        sheet.globalCompositeOperation = "source-in"
        sheet.fillStyle = g
        sheet.fillRect(0, 0, w, h)
      })
      put(area, () => {})
      if (visible) raf = requestAnimationFrame(frame)
    }

    const wake = () => {
      if (raf || !ready || !visible) return
      last = performance.now()
      quiet = 0
      raf = requestAnimationFrame(frame)
    }

    const plan = (ms: number) => {
      window.clearTimeout(wait)
      if (!ms || calm) return
      wait = window.setTimeout(() => {
        if (!visible || over || !ready) return
        tour = 0
        tours++
        x = tx = w * 0.34; y = ty = h * 0.24
        wake()
      }, ms)
    }

    const dress = () => {
      const img = new Image()
      asked = img.src = wanted
      suit = img
      img.decode().then(() => {
        if (suit !== img) return // another song was chosen meanwhile
        ready = true
        resize()
        if (over) wake()
        else if (visible && (touch || !tours)) plan(900)
      }, () => { if (suit === img) asked = "" })
    }
    change.current = (src) => {
      if (src === wanted) return
      wanted = src
      ready = false
      tours = size = 0
      tour = -1
      window.clearTimeout(wait)
      cancelAnimationFrame(raf)
      raf = 0
      wipe()
      if (visible) dress()
    }

    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      tx = ((e.clientX - box.left) / box.width) * w
      ty = ((e.clientY - box.top) / box.height) * h
      if (!over) {
        over = true
        if (tour < 0) { x = tx; y = ty }
        tour = -1
      }
      wake()
    }
    const leave = () => {
      over = false
      if (touch) plan(4200)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) { cancelAnimationFrame(raf); raf = 0; tour = -1; window.clearTimeout(wait); return }
      if (asked !== wanted) dress()
      else if (ready && (touch || !tours)) plan(900)
    }, { threshold: 0.35 })
    const ro = new ResizeObserver(resize)
    io.observe(el)
    ro.observe(el)
    host.addEventListener("pointermove", move)
    host.addEventListener("pointerdown", move)
    host.addEventListener("pointerleave", leave)
    host.addEventListener("pointercancel", leave)
    return () => {
      io.disconnect()
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.clearTimeout(wait)
      host.removeEventListener("pointermove", move)
      host.removeEventListener("pointerdown", move)
      host.removeEventListener("pointerleave", leave)
      host.removeEventListener("pointercancel", leave)
    }
  }, [])

  React.useEffect(() => change.current?.(suitSrc(song)), [song])

  return (
    <div aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: "100%", aspectRatio: "4/5", borderRadius: 24, overflow: "hidden", pointerEvents: "none" }}>
      <canvas ref={canvas} data-scene="suit" style={{ position: "absolute", left: `${BOX.left}%`, top: `${BOX.top}%`, width: `${BOX.width}%`, height: `${BOX.height}%` }} />
    </div>
  )
}
