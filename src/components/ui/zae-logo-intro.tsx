import * as React from "react"
import gsap from "gsap"
import { LETTERS, type LetterId } from "./zae-logo"
import { createLetterMorph, MORPH_FRAMES, MORPH_PAD, type LetterMorph } from "./letter-morph"

/**
 * Zae Labs logo intro.
 *
 * Paper opens, the four colour shapes land, the letters slide out of hidden
 * edges. The logo makes room and "DUNE" is drawn beside it in copper, then the
 * stem of the "L" grows until it is the (black) page itself.
 * The letters turn white on it, fly to the hero title and change into its
 * characters on the way. The title is made of [data-hero-glyph] elements in the
 * order of FLIGHT below; they stay hidden until the flying letters, by then
 * identical, are swapped for them in a single frame.
 * Any click, tap or key skips to the exit.
 */

// Each letter is revealed inside its own window [x, y, width, height] and
// enters from the given offset, so it seems to come out of its neighbour.
const REVEAL: { id: LetterId; box: number[]; from: { x?: number; y?: number }; at: number }[] = [
  { id: "Z", box: [506, 700, 268, 356], from: { x: -275 }, at: 0 },
  { id: "a1", box: [770, 780, 262, 284], from: { y: 290 }, at: 0.14 },
  { id: "e", box: [1022, 780, 256, 284], from: { y: 290 }, at: 0.24 },
  { id: "L", box: [600, 1040, 232, 336], from: { y: -340 }, at: 0.44 },
  { id: "b", box: [1094, 1036, 262, 344], from: { y: -346 }, at: 0.56 },
  { id: "a2", box: [826, 1096, 262, 284], from: { y: 290 }, at: 0.62 },
  { id: "s", box: [1350, 1096, 230, 284], from: { x: -235 }, at: 0.78 },
]

// Logo part -> character of the hero title; the blue dot becomes the full stop.
const FLIGHT = ["Z", "a1", "e", "L", "a2", "b", "s", "dot"] as const

const FLY_MS = 1150
const PAGE_DELAY = 860 // the page stays black while the letters cross it
const PAGE_MS = 700
const STEPS = 60

const DOT = "M852.5 719a39 39 0 1 0 78 0a39 39 0 1 0 -78 0Z"
const WHITE = [255, 255, 255]
const PAGE_INK = "#1c0f0a" // the darkest shadow of the hero, so the page that opens belongs to it
const BLUE = [100, 141, 203]

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const glide = gsap.parseEase("power3.inOut")
/** Progress of a move that only lasts from `a` to `b` of the flight. */
const part = (t: number, a: number, b: number) => glide(clamp01((t - a) / (b - a)))

// Ink bounds [x, y, width, height] of each part on the logo grid.
const INK: Record<(typeof FLIGHT)[number], number[]> = {
  Z: [515.7, 709, 253.3, 345],
  a1: [776.7, 789.1, 248.2, 269.8],
  e: [1028.3, 789.1, 240.5, 269.2],
  L: [604, 1040, 222, 330],
  a2: [832.3, 1105.1, 249.1, 269.9],
  b: [1098, 1037, 251.5, 337.9],
  s: [1358, 1104.8, 212.1, 270],
  dot: [852.5, 680, 78, 78],
}

const VIEW = { x: 466, y: 610, w: 1104, h: 930 }
const LOGO_STYLE: React.CSSProperties = { display: "block", width: "100%", height: "auto", overflow: "visible" }

// "Zae Labs | DUNE", in shares of the logo's width. The logo is built large in
// the middle of the screen before it moves to its place in this row.
const MARK = "min(34vw, 340px, 46svh)"
const GAP = 0.12
const DUNE_WIDTH = 1.38
const ALONE = { xPercent: 50 * (DUNE_WIDTH + 2 * GAP), scale: 1.55 }

// The four letters are one bent tube, turned a quarter each time.
const PITCH = 122
const TUBES = [
  "M0 4H39.5A34.5 34.5 0 0 1 39.5 73H0",
  "M4 0V38.5A34.5 34.5 0 0 0 73 38.5V0",
  "M4 77V38.5A34.5 34.5 0 0 1 73 38.5V77",
  "M78 4H38.5A34.5 34.5 0 0 0 38.5 73H78",
]
// Dark rim, copper body, light on its back.
const TUBE_LAYERS: [colour: string, width: number][] = [
  ["#4b2417", 10.5],
  ["", 8.4],
  ["#eab798", 3.4],
  ["#fff3ea", 1],
]

/** Where the text of a one-character element starts, and its baseline. */
function textOrigin(el: HTMLElement) {
  const probe = document.createElement("span")
  probe.style.cssText = "display:inline-block;width:0;height:0"
  el.prepend(probe)
  const { left, bottom } = probe.getBoundingClientRect()
  probe.remove()
  return { x: left, y: bottom }
}

export interface ZaeLogoIntroProps {
  /** The screen is fully covered: safe to unlock scrolling without a visible shift. */
  onCovered?: () => void
  onComplete?: () => void
}

export default function ZaeLogoIntro({ onCovered, onComplete }: ZaeLogoIntroProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const uid = "zli" + React.useId().replace(/[^a-zA-Z0-9]/g, "")

  const onCompleteRef = React.useRef(onComplete)
  onCompleteRef.current = onComplete
  const onCoveredRef = React.useRef(onCovered)
  onCoveredRef.current = onCovered

  React.useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const q = gsap.utils.selector(root)
    const finish = () => onCompleteRef.current?.()

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const fade = gsap.to(root, { autoAlpha: 0, duration: 0.3, delay: 1.2, onComplete: finish })
      return () => {
        fade.revert()
      }
    }

    let leaving = false
    let covered = false
    let disposed = false
    const running: Animation[] = []
    let unstick = () => {}
    let intro: gsap.core.Timeline | undefined
    const ctx = gsap.context(() => {})

    const glyphs = Array.from(document.querySelectorAll<HTMLElement>("[data-hero-glyph]"))
    ctx.add(() => {
      gsap.set(glyphs, { opacity: 0 })
    })

    // The flying letters. Preparing one takes a few milliseconds, so they are
    // made one at a time while the logo is still being built.
    const morphs: (LetterMorph | null)[] = []
    let preparedFor = ""
    const logoScale = () => (q("[data-mark]")[0] as HTMLElement).offsetWidth / VIEW.w
    const prepare = (i: number) => {
      const id = FLIGHT[i]
      const el = glyphs[i]
      const css = getComputedStyle(el)
      const size = parseFloat(css.fontSize)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const capHeight = size * 0.72
      const ratio = dpr * Math.max(1, (INK.Z[3] * logoScale()) / capHeight)
      morphs[i] = createLetterMorph({
        char: el.textContent ?? "",
        font: { style: css.fontStyle, weight: css.fontWeight, family: css.fontFamily, size },
        ratio,
        path: new Path2D(id === "dot" ? DOT : LETTERS[id]),
        box: INK[id],
        from: id === "dot" ? BLUE : WHITE,
        to: WHITE,
      })
    }
    const sizeKey = () => `${window.innerWidth}x${window.innerHeight}`
    const canMorph = glyphs.length === FLIGHT.length
    let prepTimer = 0
    const prepareNext = () => {
      if (leaving) return
      if (!morphs.length) preparedFor = sizeKey()
      if (morphs.length < FLIGHT.length) {
        prepare(morphs.length)
        prepTimer = window.setTimeout(prepareNext, 60)
      }
    }
    if (canMorph) {
      // The title font has to be there first, or the wrong shape is measured.
      const fonts = glyphs.map((el) => {
        const css = getComputedStyle(el)
        return document.fonts.load(`${css.fontStyle} ${css.fontWeight} 40px ${css.fontFamily}`, el.textContent ?? "")
      })
      Promise.allSettled(fonts).then(() => {
        if (!disposed) prepTimer = window.setTimeout(prepareNext, 200)
      })
    }

    // Logo position of every part, taken before anything moves.
    let origin = { x: 0, y: 0, scale: 1 }

    /** Put each flying letter on its title character and return its way there. */
    const place = () =>
      morphs.map((m, i) => {
        if (!m) return null
        const id = FLIGHT[i]
        const [x, y, w, h] = INK[id]
        const text = textOrigin(glyphs[i])
        const pad = MORPH_PAD / m.ratio
        const left = text.x + m.ink.x - pad
        const top = text.y + m.ink.y - pad
        m.el.style.left = `${left}px`
        m.el.style.top = `${top}px`
        const start = {
          x: origin.x + (x - VIEW.x) * origin.scale,
          base: origin.y + (y + h - VIEW.y) * origin.scale,
          sx: (w * origin.scale) / m.ink.w,
          sy: (h * origin.scale) / m.ink.h,
        }
        const end = { x: left + pad, base: top + pad + m.ink.h }
        // "Labs" first moves out from under "Zae", then up beside it; the dot
        // passes over the word before it drops to the end of the line.
        const isDot = id === "dot"
        const [acrossEnd, upStart] = i < 3 ? [1, 0] : isDot ? [0.75, 0.4] : [0.8, 0.2]
        const hop = isDot ? glyphs[i].getBoundingClientRect().height * 0.6 : 0
        return (t: number) => {
          const across = part(t, 0, acrossEnd)
          const up = part(t, upStart, 1)
          const sx = mix(start.sx, 1, across)
          const sy = mix(start.sy, 1, across)
          const tx = mix(start.x, end.x, across) - left - pad * sx
          const ty = mix(start.base, end.base, up) - hop * Math.sin(Math.PI * across) - top - (pad + m.ink.h) * sy
          return `translate(${tx}px, ${ty}px) scale(${sx}, ${sy})`
        }
      })

    const land = () => {
      covered = true
      onCoveredRef.current?.()
      ctx.add(() => {
        gsap.set(root, { pointerEvents: "none" })
        const flyer = q("[data-flyer]")[0] as HTMLElement
        flyer.style.clipPath = "none"

        // Web Animations run off the main thread, so the flight stays smooth
        // even while the page underneath is busy starting up.
        const run = (el: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
          const a = el.animate(frames, { fill: "both", ...options })
          running.push(a)
          return a
        }

        const inView = glyphs.every((el) => {
          const b = el.getBoundingClientRect()
          return b.bottom > 0 && b.top < window.innerHeight
        })
        if (!inView || morphs.length !== FLIGHT.length || morphs.some((m) => !m)) {
          gsap.set(glyphs, { opacity: 1 })
          run(flyer, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 })
          run(q("[data-stage]")[0], [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 200 }).onfinish = finish
          return
        }

        // The page can already be scrolled: keep the letters glued to it.
        const startScroll = window.scrollY
        const stick = () => {
          flyer.style.transform = `translateY(${startScroll - window.scrollY}px)`
        }
        window.addEventListener("scroll", stick, { passive: true })
        unstick = () => window.removeEventListener("scroll", stick)

        // Unlocking the scrollbar may have moved the title, so measure again.
        const paths = place()
        paths.forEach((path, i) => {
          const m = morphs[i]!
          run(m.el, Array.from({ length: STEPS + 1 }, (_, n) => ({ transform: path!(n / STEPS) })), { duration: FLY_MS })
          run(
            m.strip,
            [{ transform: "translateX(0%)" }, { transform: `translateX(${(-100 * (MORPH_FRAMES - 1)) / MORPH_FRAMES}%)` }],
            { duration: FLY_MS * 0.55, delay: FLY_MS * 0.2, easing: `steps(${MORPH_FRAMES - 1}, end)` },
          )
        })

        // The black page dissolves around the finished title.
        run(q("[data-stage]")[0], [{ opacity: 1 }, { opacity: 0 }], {
          duration: PAGE_MS,
          delay: PAGE_DELAY,
          easing: "ease-in-out",
        }).onfinish = () => {
          gsap.set(glyphs, { opacity: 1 })
          flyer.style.visibility = "hidden"
          finish()
        }
      })
    }

    const leave = () => {
      if (leaving) return
      leaving = true
      intro?.pause()
      ctx.add(() => {
        // Lay a plain div over the stem of the L: scaling it is far cheaper
        // than scaling the whole SVG up to screen size.
        const stem = q("[data-stem]")[0].getBoundingClientRect()
        const w = window.innerWidth
        const h = window.innerHeight
        const reach = (centre: number, size: number, full: number) => (2.2 * Math.max(centre, full - centre)) / size
        const bar = q("[data-bar]")[0] as HTMLElement
        const flyer = q("[data-flyer]")[0] as HTMLElement
        gsap.set(bar, { left: stem.left, top: stem.top, width: stem.width, height: stem.height })

        // White letters only show where the black bar already is.
        const followBar = () => {
          if (covered) return
          const b = bar.getBoundingClientRect()
          const cut = (n: number) => `${Math.max(0, n)}px`
          flyer.style.clipPath = `inset(${cut(b.top)} ${cut(w - b.right)} ${cut(h - b.bottom)} ${cut(b.left)})`
        }
        followBar()

        // Skipped early or resized: make whatever is missing now.
        if (canMorph) {
          if (morphs.length && preparedFor !== sizeKey()) morphs.length = 0
          while (morphs.length < FLIGHT.length) prepare(morphs.length)
          const logo = q("[data-logo]")[0].getBoundingClientRect()
          origin = { x: logo.left, y: logo.top, scale: logo.width / VIEW.w }
          place().forEach((path, i) => {
            if (!path) return
            morphs[i]!.el.style.transform = path(0)
            flyer.append(morphs[i]!.el)
          })
        }

        // The bar starts as the stem of the black "L", so the white one
        // rises in it once the bar outgrows it.
        const whiteL = morphs[FLIGHT.indexOf("L")]?.el ?? []

        gsap
          .timeline({ onUpdate: followBar })
          .set(whiteL, { clipPath: "inset(100% 0% 0% 0%)" })
          .to(whiteL, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.26, ease: "power2.out" }, 0.5)
          .set([bar, flyer], { autoAlpha: 1 }, 0)
          .to(bar, { scaleY: reach(stem.top + stem.height / 2, stem.height, h), duration: 0.42, ease: "power3.in" }, 0)
          .to(
            q("[data-shape]:not([data-shape=blue])"),
            { scale: 0, transformOrigin: "50% 50%", duration: 0.36, ease: "back.in(1.8)", stagger: 0.04 },
            0,
          )
          .to(bar, { scaleX: reach(stem.left + stem.width / 2, stem.width, w), duration: 0.6, ease: "expo.inOut" }, 0.34)
          .call(land)
      })
    }

    ctx.add(() => {
      const tl = (intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" }, onComplete: leave }))

      tl.fromTo(q("[data-paper]"), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "expo.inOut" }, 0.1)

      // Colour shapes
      tl.fromTo(q("[data-shape=red]"), { y: -1100 }, { y: 0, duration: 0.85, ease: "bounce.out" }, 0.5)
        .fromTo(q("[data-shape=yellow]"), { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.7 }, 0.72)
        .fromTo(
          q("[data-shape=green]"),
          { scale: 0, rotation: -180, transformOrigin: "50% 50%" },
          { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.5)" },
          0.86,
        )
        .fromTo(
          q("[data-shape=blue]"),
          { scale: 0, transformOrigin: "50% 50%" },
          { scale: 1, duration: 0.5, ease: "back.out(2.6)" },
          1.02,
        )

      // Letters
      for (const { id, from, at } of REVEAL) {
        tl.fromTo(q(`[data-letter=${id}]`), { x: 0, y: 0, ...from }, { x: 0, y: 0, duration: 0.8 }, 1.15 + at)
      }

      // The logo steps aside, a line falls between the two and DUNE is drawn
      tl.fromTo(q("[data-mark]"), ALONE, { xPercent: 0, scale: 1, duration: 0.95, ease: "power3.inOut" }, 2.05)
        .fromTo(q("[data-rule]"), { scaleY: 0 }, { scaleY: 1, duration: 0.7 }, 2.7)
      q("[data-tube]").forEach((tube, i) => {
        tl.set(tube, { autoAlpha: 1 }, 2.62 + i * 0.13).fromTo(
          tube.children,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.85, ease: "power2.inOut" },
          2.62 + i * 0.13,
        )
      })
      tl.set(q("[data-tube]"), { autoAlpha: 0 }, 0)
        .fromTo(q("[data-needle]"), { scaleX: 0, transformOrigin: "50% 50%" }, { scaleX: 1, duration: 0.75 }, 3.45)
        .fromTo(q("[data-eye]"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(2.6)" }, 3.5)

      // The blue dot hops once when both names stand, then a short hold
      tl.to(q("[data-shape=blue]"), { y: -90, duration: 0.24, ease: "power2.out" }, 3.55)
        .to(q("[data-shape=blue]"), { y: 0, duration: 0.42, ease: "bounce.out" })
        .to({}, { duration: 0.35 })
    })

    // The graphics card is being switched on (see index.html): opening the paper
    // meanwhile would skip its first frames.
    const warm = (window as { zaeWarm?: Promise<unknown> }).zaeWarm
    Promise.race([warm, new Promise((go) => window.setTimeout(go, 900))]).then(() => {
      if (!disposed && !leaving) intro?.play()
    })

    const onKey = () => leave()
    root.addEventListener("pointerdown", leave)
    window.addEventListener("keydown", onKey)
    return () => {
      root.removeEventListener("pointerdown", leave)
      window.removeEventListener("keydown", onKey)
      disposed = true
      clearTimeout(prepTimer)
      unstick()
      ctx.revert()
      running.forEach((a) => a.cancel())
      morphs.forEach((m) => m?.el.remove())
    }
  }, [])

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Zae Labs | Dune"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        display: "grid",
        placeItems: "center",
        pointerEvents: "auto",
        cursor: "pointer",
      }}
    >
      <div data-stage style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: PAGE_INK }}>
        <div data-paper style={{ position: "absolute", inset: 0, background: "#fff" }} />
        <div style={{ position: "relative", gridArea: "1 / 1", display: "flex", alignItems: "center", fontSize: MARK, gap: `${GAP}em` }}>
          <div data-mark style={{ flex: "none", width: "1em" }}>
            <svg
              data-logo
              viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
              aria-hidden="true"
              style={LOGO_STYLE}
            >
              <defs>
                {REVEAL.map(({ id, box: [x, y, width, height] }) => (
                  <clipPath key={id} id={`${uid}-${id}`}>
                    <rect x={x} y={y} width={width} height={height} />
                  </clipPath>
                ))}
              </defs>
              <circle data-shape="red" cx="555.5" cy="699" r="90" fill="#de3820" />
              <circle data-shape="blue" cx="891.5" cy="719" r="39" fill="#648dcb" />
              <rect data-shape="yellow" x="465.5" y="1233.5" width="179" height="307" fill="#fbec79" />
              <rect data-shape="green" x="930.5" y="1162" width="167.5" height="187" fill="#b9e286" />
              {REVEAL.map(({ id }) => (
                <g key={id} clipPath={`url(#${uid}-${id})`}>
                  <path data-letter={id} d={LETTERS[id]} fill={PAGE_INK} fillRule="evenodd" />
                </g>
              ))}
              <rect data-stem x="604" y="1052" width="67" height="318" fill="none" />
            </svg>
          </div>
          <div data-rule style={{ flex: "none", width: 1.5, height: "0.62em", marginInline: -0.75, background: PAGE_INK, opacity: 0.55 }} />
          <svg data-dune viewBox="-6 -8 513 93" aria-hidden="true" style={{ flex: "none", width: `${DUNE_WIDTH}em`, height: "auto", overflow: "visible" }}>
            <defs>
              <linearGradient id={`${uid}-copper`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="77">
                <stop offset="0" stopColor="#d9977a" />
                <stop offset="0.5" stopColor="#a4583e" />
                <stop offset="1" stopColor="#74392a" />
              </linearGradient>
            </defs>
            {TUBES.map((d, i) => (
              <g key={d} transform={`translate(${i * PITCH} 0)`}>
                <g data-tube>
                  {TUBE_LAYERS.map(([colour, width]) => (
                    <path key={width} d={d} fill="none" stroke={colour || `url(#${uid}-copper)`} strokeWidth={width} pathLength={1} strokeDasharray="1 1" />
                  ))}
                </g>
              </g>
            ))}
            <g transform={`translate(${3 * PITCH} 0)`}>
              <path data-needle d="M-34 38.5 28 37.6Q47 32.5 66 37.6L137 38.5 66 39.4Q47 44.5 28 39.4Z" fill="#a4583e" />
              <circle data-eye cx="47" cy="38.5" r="3.4" fill={PAGE_INK} />
            </g>
          </svg>
        </div>
        <div data-bar style={{ position: "absolute", background: PAGE_INK, visibility: "hidden" }} />
      </div>
      <div data-flyer aria-hidden="true" style={{ position: "absolute", inset: 0, visibility: "hidden" }} />
    </div>
  )
}
