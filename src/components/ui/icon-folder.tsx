"use client"

import * as React from "react"

/**
 * Glass folder with app icons fanned out of it, based on "Icon Folder" by
 * Roman Vasnev (21st.dev/@romanvasnev). Changes from the original: every item
 * opens something (link or action), the chips are the keyboard-friendly way in,
 * and the fan narrows to fit the folder width.
 */

export interface FolderItem {
  label: string
  /** Square picture, or a custom node on a coloured tile. */
  src?: string
  node?: React.ReactNode
  background?: string
  /** Opens in a new tab. */
  href?: string
  onSelect?: () => void
}

export interface IconFolderProps {
  title: string
  items: FolderItem[]
  className?: string
}

const EASE = "cubic-bezier(.2,.8,.2,1)"
const TILE = 101

/* Folder outlines: the front pocket has its tab on the left, the back plate on the right. */
const frontPath = (w: number, h: number, r = 24, d = 24, s = 46) => {
  const tw = Math.round(w * 0.42)
  return `M0 ${r}A${r} ${r} 0 0 1 ${r} 0L${tw} 0C${tw + s * 0.55} 0 ${tw + s * 0.45} ${d} ${tw + s} ${d}L${w - r} ${d}A${r} ${r} 0 0 1 ${w} ${d + r}L${w} ${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}L${r} ${h}A${r} ${r} 0 0 1 0 ${h - r}Z`
}
const backPath = (w: number, h: number, r = 24, d = 24, s = 46) => {
  const x = w - Math.round(w * 0.4)
  return `M0 ${d + r}A${r} ${r} 0 0 1 ${r} ${d}L${x - s} ${d}C${x - s * 0.45} ${d} ${x - s * 0.55} 0 ${x} 0L${w - r} 0A${r} ${r} 0 0 1 ${w} ${r}L${w} ${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}L${r} ${h}A${r} ${r} 0 0 1 0 ${h - r}Z`
}

const FRONT_H = 160
const HEIGHT = 286
const BACK_H = HEIGHT - 14

/** Same target for the icon and its chip. The icon is a pointer shortcut only. */
function Target({
  item,
  shortcut,
  ...rest
}: { item: FolderItem; shortcut?: boolean } & React.HTMLAttributes<HTMLElement>) {
  const extra = shortcut ? { tabIndex: -1 } : {}
  return item.href ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" draggable={false} {...extra} {...rest} />
  ) : (
    <button type="button" onClick={item.onSelect} {...extra} {...rest} />
  )
}

export function IconFolder({ title, items, className = "" }: IconFolderProps) {
  const gid = React.useId().replace(/:/g, "")
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(0)
  const [shown, setShown] = React.useState(false)
  const [wide, setWide] = React.useState(false)
  const [active, setActive] = React.useState<number | null>(null)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    const ro = new ResizeObserver(() => setWidth(el.offsetWidth))
    ro.observe(el)
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setShown(true)
        io.disconnect()
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  const n = items.length
  const visible = shown || reduced
  const spread = n > 1 ? Math.min(n > 3 ? 84 : 104, Math.max(20, (width - TILE - 36) / (n - 1) / 1.15)) : 0
  const tilt = n > 1 ? 25 / (n - 1) : 0
  const front = width ? frontPath(width, FRONT_H) : ""
  const back = width ? backPath(width, BACK_H) : ""

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={title}
      onPointerEnter={(e) => e.pointerType === "mouse" && setWide(true)}
      onPointerLeave={() => {
        setWide(false)
        setActive(null)
      }}
      onFocus={(e) => e.target.matches(":focus-visible") && setWide(true)}
      onBlur={() => setWide(false)}
      className={`relative isolate w-full select-none text-ink ${className}`}
      style={{
        height: HEIGHT,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(34px) scale(.94)",
        transition: reduced ? "none" : `transform .9s ${EASE}, opacity .6s ease`,
      }}
    >
      {/* back plate */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: BACK_H,
          background: "linear-gradient(180deg,rgb(var(--shade) / .34),rgb(var(--shade) / .2) 60%)",
          clipPath: back ? `path('${back}')` : undefined,
        }}
      >
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <path d={back} fill="none" stroke="rgb(255 255 255 / .4)" strokeWidth="2" />
        </svg>
      </div>

      {/* fanned icons */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {items.map((item, i) => {
          const k = i - (n - 1) / 2
          const y = k * k * (n > 4 ? 6 : 9) - (wide ? 6 : 0)
          const rot = k * tilt * (wide ? 1.2 : 1)
          const on = active === i
          return (
            <div
              key={item.label}
              className="absolute left-1/2 top-[16px]"
              style={{
                width: TILE,
                height: TILE,
                marginLeft: -TILE / 2,
                zIndex: on ? 5 : undefined,
                opacity: visible ? 1 : 0,
                transform: visible
                  ? `translate3d(${k * spread * (wide ? 1.15 : 1)}px, ${y}px, 0) rotate(${rot}deg)`
                  : `translate3d(${k * spread * 0.6}px, 80px, 0)`,
                transition: reduced ? "none" : `transform ${wide ? 0.6 : 0.9}s ${EASE}, opacity .5s`,
                transitionDelay: reduced ? "0s" : wide ? `${i * 0.04}s` : `${i * 0.06}s`,
              }}
            >
              <Target
                item={item}
                shortcut
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onPointerLeave={() => setActive((a) => (a === i ? null : a))}
                className="pointer-events-auto grid h-full w-full cursor-pointer place-items-center overflow-hidden rounded-[26px]"
                style={{
                  background: item.src ? "#333" : item.background,
                  color: "#fff",
                  boxShadow: "0 14px 30px rgb(var(--shade) / .4), inset 0 0 0 1px rgba(255,255,255,.14)",
                  transform: on ? `translateY(-22px) rotate(${-rot}deg) scale(1.08)` : "none",
                  transition: reduced ? "none" : `transform .45s ${EASE}`,
                }}
              >
                {item.src ? (
                  <img src={item.src} alt="" draggable={false} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  item.node
                )}
              </Target>
            </div>
          )
        })}
      </div>

      {/* glass front pocket */}
      <div
        className="absolute inset-x-0 bottom-0 bg-surface/95 md:bg-surface/70 md:backdrop-blur-[18px] md:backdrop-saturate-150"
        style={{
          height: FRONT_H,
          backgroundImage: "linear-gradient(160deg,rgb(255 255 255 / .6),rgb(255 255 255 / 0) 55%)",
          clipPath: front ? `path('${front}')` : undefined,
        }}
      >
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`edge-${gid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="rgb(255 255 255 / .95)" />
              <stop offset=".35" stopColor="rgb(255 255 255 / .5)" />
              <stop offset="1" stopColor="rgb(255 255 255 / .3)" />
            </linearGradient>
          </defs>
          <path d={front} fill="none" stroke={`url(#edge-${gid})`} strokeWidth="2" />
        </svg>

        <h3 className="px-5 pt-8 text-xl font-medium leading-[26px] tracking-[-0.03em]">{title}</h3>
        <ul className="mx-5 mt-3 flex list-none flex-wrap gap-1.5">
          {items.map((item, i) => (
            <li key={item.label}>
              <Target
                item={item}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onPointerLeave={() => setActive((a) => (a === i ? null : a))}
                onFocus={(e) => e.target.matches(":focus-visible") && setActive(i)}
                onBlur={() => setActive(null)}
                className="flex h-7 cursor-pointer items-center whitespace-nowrap rounded-full border px-2.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ink/60"
                style={{
                  background: "rgb(var(--ink-rgb) / .05)",
                  borderColor: active === i ? "rgb(var(--ink-rgb) / .5)" : "rgb(var(--ink-rgb) / .18)",
                  color: active === i ? "var(--ink)" : "rgb(var(--ink-rgb) / .8)",
                  transition: "border-color .2s ease, color .2s ease",
                }}
              >
                {item.label}
              </Target>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default IconFolder
