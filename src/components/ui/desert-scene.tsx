import * as React from "react"
import { sceneSrc, useSong } from "@/components/ui/song-themes"

export type SceneName = "thopter" | "citadel" | "lander" | "harvester" | "strike" | "fallen"

// The picture dissolves into the page at the bottom and has no sky of its own,
// so it sits behind a section without any edge. Its fire and beams are a second
// picture of light alone, which flickers by its opacity.
//
// Leaving a section never drags its ground up the screen: once the section ends
// the picture stays where it is, at the bottom of the window, and dissolves while
// the next section slides over it. The spacer below is how long it stays.
// The last picture has nothing after it: it never dissolves, it only thins out
// towards its lower edge so that the footer stands in its sand.
const CSS = `
.zds{position:absolute;inset:auto 0 calc(-1 * var(--zds-hold));z-index:0;pointer-events:none}
.zds::before{content:"";display:block;height:var(--zds-hold)}
.zds-stage{position:sticky;bottom:0;overflow:hidden;transform-origin:50% 100%}
.zds[data-on] .zds-stage{will-change:opacity,transform}
.zds-last .zds-stage{-webkit-mask-image:linear-gradient(#000 calc(100% - var(--zds-hold) * 1.25),transparent);mask-image:linear-gradient(#000 calc(100% - var(--zds-hold) * 1.25),transparent)}
.zds-view{position:relative;width:max(100%,960px);margin-left:calc((100% - max(100%,960px)) * var(--zds-at))}
.zds img{display:block;width:100%;height:auto;max-width:none}
.zds .zds-fire{position:absolute;inset:0;height:100%;opacity:.5;animation:zdsFire 4.7s linear infinite}
.zds:not([data-on]) .zds-fire{animation-play-state:paused}
@keyframes zdsFire{0%,100%{opacity:.4}7%{opacity:.95}12%{opacity:.5}23%{opacity:.7}31%{opacity:.35}38%{opacity:1}44%{opacity:.55}58%{opacity:.42}63%{opacity:.85}69%{opacity:.5}84%{opacity:.75}91%{opacity:.38}}
.zds .zfl{position:absolute;left:0;top:var(--zfl-top);width:100%;animation:zflPass 24s linear infinite}
.zfl-frame{width:clamp(120px,12vw,230px);aspect-ratio:440/280;overflow:hidden;animation:zflSway 5s ease-in-out infinite alternate}
.zds .zfl img{width:1000%;margin:0;animation:zflBeat .5s steps(10) infinite}
.zfl-left{animation-direction:reverse!important}
.zfl-left .zfl-frame{scale:-1 1}
.zds:not([data-on]) .zfl,.zds:not([data-on]) .zfl *{animation-play-state:paused!important}
@keyframes zflPass{from{transform:translateX(-240px)}to{transform:translateX(100%)}}
@keyframes zflSway{from{transform:translateY(-9%) rotate(-2deg)}to{transform:translateY(11%) rotate(2deg)}}
@keyframes zflBeat{to{transform:translateX(-100%)}}
@media (prefers-reduced-motion:reduce){.zds .zfl{display:none}.zds .zds-fire{animation:none}}
`

interface DesertSceneProps {
  name: SceneName
  /** Part of the picture that phones look at: 0 is the left edge, 1 the right one. */
  focus?: number
  height: number
  /** The craft of the song that crosses the sky of this picture, and how far down it flies. It stays out of indoor pictures. */
  flyer?: { to: "left" | "right"; top: string }
  /** How far the page scrolls while the picture dissolves. Not longer than what follows the section. */
  hold?: string
  /** The page ends here: the picture stays instead of dissolving. */
  last?: boolean
}

/** A view of the world of the song along the bottom of a section. The section has to be positioned. */
export function DesertScene({ name, focus = 0.5, height, flyer, hold = "64vh", last = false }: DesertSceneProps) {
  const song = useSong()
  const ref = React.useRef<HTMLDivElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)

  // Unpack the pictures a little before they scroll into view, so that scrolling does not wait for them.
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      el.querySelectorAll("img").forEach((img) => {
        img.loading = "eager"
        img.decode().catch(() => {})
      })
    }, { rootMargin: "1100px 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // The dissolve follows the scroll, and the craft and the fire only move while someone can see them.
  React.useEffect(() => {
    const el = ref.current
    const view = stage.current
    if (!el || !view) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    let near = false
    let was = -1
    const sync = () => {
      raf = 0
      const stay = el.offsetHeight - view.offsetHeight
      const past = window.innerHeight - (el.getBoundingClientRect().bottom - stay)
      const t = last ? 0 : Math.min(1, Math.max(0, (past / Math.max(1, stay) - 0.06) / 0.86))
      if (t === was) return
      was = t
      view.style.opacity = (1 - t * t * (3 - 2 * t)).toFixed(3)
      view.style.transform = calm || !t ? "" : `scale(${(1 + 0.05 * t).toFixed(4)})`
      view.style.visibility = t === 1 ? "hidden" : ""
      el.toggleAttribute("data-on", near && t < 1)
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(sync)
    }
    const io = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting
      was = -1
      if (near) {
        window.addEventListener("scroll", queue, { passive: true })
        window.addEventListener("resize", queue)
        queue()
      } else {
        window.removeEventListener("scroll", queue)
        window.removeEventListener("resize", queue)
        el.removeAttribute("data-on")
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
    }
  }, [last])

  return (
    <div ref={ref} className={last ? "zds zds-last" : "zds"} aria-hidden="true" style={{ "--zds-at": focus, "--zds-hold": hold } as React.CSSProperties}>
      <style>{CSS}</style>
      <div ref={stage} className="zds-stage">
        <div className="zds-view">
          <img data-scene={name} src={sceneSrc(name, song)} width={2000} height={height} alt="" loading="lazy" decoding="sync" draggable={false} />
          <img className="zds-fire" data-scene={`${name}-fx`} src={sceneSrc(`${name}-fx`, song)} width={800} height={Math.round(height * 0.4)} alt="" loading="lazy" decoding="async" draggable={false} />
        </div>
        {flyer && !song.indoors?.includes(name) && (
          <div className={`zfl zfl-${flyer.to}`} style={{ "--zfl-top": flyer.top } as React.CSSProperties}>
            <div className="zfl-frame">
              <img data-scene="flyer" src={sceneSrc("flyer", song)} width={3520} height={224} alt="" loading="lazy" decoding="async" draggable={false} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
