import * as React from "react"
import { flushSync } from "react-dom"

/**
 * Mounts heavy sections one at a time while the browser is idle, instead of
 * all at once during the intro. Anything about to scroll into view goes first.
 */

type Job = () => void
const queue: Job[] = []
let started = false
let pumping = false
const settled = new Set<() => void>()

const idle = (run: () => void) =>
  typeof window.requestIdleCallback === "function"
    ? window.requestIdleCallback(run, { timeout: 1200 })
    : window.setTimeout(run, 180)

// Mounting while someone scrolls is felt as a hitch, so wait for a pause.
const QUIET_MS = 350
let lastMove = 0
if (typeof window !== "undefined") {
  const moved = () => (lastMove = performance.now())
  for (const type of ["scroll", "wheel", "touchmove"]) window.addEventListener(type, moved, { passive: true })
}

function pump() {
  if (pumping || !started) return
  const moving = lastMove && performance.now() - lastMove < QUIET_MS
  if (moving && queue.length) {
    pumping = true
    window.setTimeout(() => {
      pumping = false
      pump()
    }, QUIET_MS)
    return
  }
  const job = queue.shift()
  if (!job) {
    settled.forEach((run) => run())
    return
  }
  pumping = true
  idle(() => {
    job()
    // Leave room for the section's own first render before the next one.
    window.setTimeout(() => {
      pumping = false
      pump()
    }, 260)
  })
}

/** Call once the intro is over. */
export function startDeferred() {
  started = true
  pump()
}

/** Mount everything that is still waiting right away (a menu jump needs final positions). */
export function flushDeferred() {
  if (queue.length) flushSync(() => queue.splice(0).forEach((job) => job()))
}

export interface DeferredProps {
  children: React.ReactNode
  fallback: React.ReactElement
  /** Only mount when close to the viewport, never in the background. */
  nearOnly?: boolean
}

export function Deferred({ children, fallback, nearOnly = false }: DeferredProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    if (ready) return
    const job = () => setReady(true)
    if (!nearOnly) {
      queue.push(job)
      pump()
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && job(), { rootMargin: "1200px 0px" })
    // During the intro the page is covered and locked: wait for it to finish.
    const watch = window.setInterval(() => {
      if (!started || !ref.current) return
      window.clearInterval(watch)
      io.observe(ref.current)
    }, 200)
    return () => {
      const at = queue.indexOf(job)
      if (at >= 0) queue.splice(at, 1)
      window.clearInterval(watch)
      io.disconnect()
    }
  }, [ready, nearOnly])

  if (!ready) return <div ref={ref}>{fallback}</div>
  return <React.Suspense fallback={fallback}>{children}</React.Suspense>
}

/**
 * Lets the browser skip layout and paint of the given sections while they are
 * off screen. Their exact height is written down first, so nothing jumps.
 * Skipping also clips a section to its own box, and the desert scenes hang over
 * the section below them, so it is lifted while a section is near the screen.
 */
export function useSkipOffscreen(ids: string[]) {
  const key = ids.join(",")
  React.useEffect(() => {
    if (!CSS.supports("content-visibility", "auto")) return
    const els = () => key.split(",").map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    let timer = 0
    let width = window.innerWidth
    const near = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const { style } = target as HTMLElement
          if (isIntersecting) style.removeProperty("content-visibility")
          else {
            // The browser adds the padding to this height itself: with the padding in it, the
            // section would grow by that much the moment it is skipped, and push the page along.
            const box = getComputedStyle(target)
            const rim = [box.paddingTop, box.paddingBottom, box.borderTopWidth, box.borderBottomWidth]
            const inner = rim.reduce((left, side) => left - parseFloat(side), boundingClientRect.height)
            style.setProperty("contain-intrinsic-block-size", `auto ${Math.max(0, inner)}px`)
            style.setProperty("content-visibility", "auto")
          }
        }
      },
      { rootMargin: "100% 0px" },
    )
    const arm = () => els().forEach((el) => near.observe(el))
    const disarm = () => {
      near.disconnect()
      els().forEach((el) => el.style.removeProperty("content-visibility"))
    }
    const armSoon = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(arm, 1200)
    }
    const onResize = () => {
      if (window.innerWidth === width) return
      width = window.innerWidth
      disarm()
      armSoon()
    }
    settled.add(armSoon)
    window.addEventListener("resize", onResize, { passive: true })
    return () => {
      settled.delete(armSoon)
      window.clearTimeout(timer)
      window.removeEventListener("resize", onResize)
      disarm()
    }
  }, [key])
}
