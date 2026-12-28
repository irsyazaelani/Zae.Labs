import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import { HeroAtmosphere } from "@/components/ui/hero-atmosphere"
import { useSong } from "@/components/ui/song-themes"

/**
 * Layered parallax scene, based on "Parallax Scrolling" by Osmo (osmo.supply).
 * Sky, mountain, title and foreground scroll at different speeds; the title
 * sits between the giant and the one who stands in front of it.
 */

// All layers share one 2000x1906 frame. It covers the scene and is placed so
// that the giant looks down on the title, which is always at --head, whatever the screen shape.
const CSS = `
.zp{--h:max(100svh,580px);--head:calc(var(--h)*.6);--ih:max(calc(var(--h)*1.42),106vw);--iw:calc(var(--ih)*1.0493);
  --title:min(calc(10vw + 34px),220px,calc(var(--h)*.26));
  position:relative;width:100%;height:var(--h)}
/* Ends in the page colour, which then dissolves into the section below: no edge. */
.zp::after{content:"";position:absolute;left:0;right:0;top:calc(100% - 1px);height:70vh;background:linear-gradient(rgb(var(--page)),rgb(var(--page) / .86) 18%,rgb(var(--page) / .5) 48%,rgb(var(--page) / .17) 76%,rgb(var(--page) / 0));pointer-events:none}
.zp-stage{position:absolute;inset:0;overflow:hidden;background:var(--hero-bg)}
.zp-layer{position:absolute;inset:0;will-change:transform}
.zp-off .zp-stage{visibility:hidden}
.zp-off .zp-layer{will-change:auto}
.zp-lights{animation:zpLights 3.4s ease-in-out infinite alternate}
.zp-lights-b{animation-delay:-3.4s}
.zae-playing .zp-lights{animation-duration:.9s}
.zae-playing .zp-lights-b{animation-delay:-.9s}
.zp-off .zp-lights,.zae-intro .zp-lights{animation-play-state:paused}
@keyframes zpLights{from{opacity:.25}to{opacity:1}}
.zp-img{position:absolute;display:block;max-width:none;width:var(--iw);height:var(--ih);left:calc(50% - var(--iw)*.4875);top:calc(var(--head) - var(--ih)*.488);pointer-events:none;user-select:none}
@media (max-aspect-ratio:1/1){.zp-giant .zp-img{margin-top:calc(var(--ih)*var(--rise)*-1)}}
@media (min-aspect-ratio:1/1) and (max-aspect-ratio:17/10){.zp-giant .zp-img{margin-top:calc(var(--ih)*var(--rise)*-.4)}}
.zp-front{position:absolute;inset:0;pointer-events:none;transition:transform 1.3s cubic-bezier(.16,1,.3,1)}
.zp-layer[data-parallax-layer="4"]{pointer-events:none}
/* Stand between the two words of the title, not in front of a letter. */
.zp-front .zp-img{margin-left:calc(var(--title)*-.3)}
.zp-front img{position:absolute;display:block;max-width:none;height:auto}
.zp-front .zp-ground{inset:0;width:100%;height:100%}
.zp-air{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
/* While the logo letters fly in, the warrior waits below the title, then steps up in front of it. */
.zae-landing .zp-front{transform:translateY(calc(var(--h)*.24))}
.zp-title{position:absolute;left:0;right:0;bottom:calc(100% - var(--head) - var(--h)*.02 - var(--title)*.2);display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 16px}
.zp-shade{position:absolute;inset:auto 0 0;height:30%;background:linear-gradient(to bottom,rgb(var(--page) / 0),rgb(var(--page) / .66) 42%,rgb(var(--page)) 90%);pointer-events:none}
@media (prefers-reduced-motion:reduce){.zp-front{transition:none}.zp-lights{animation:none}}
`

export interface ParallaxSceneProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Goes between the giant and the one in front of it. */
  title: React.ReactNode
  /** Goes on top of everything and scrolls with the page. */
  children?: React.ReactNode
}

export function ParallaxScene({ title, children, className, ...rest }: ParallaxSceneProps) {
  const ref = React.useRef<HTMLElement>(null)
  const frame = React.useRef<HTMLDivElement>(null)
  const song = useSong()

  // Its large picture layers stay in GPU memory while they are only scrolled past: let them go.
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => el.classList.toggle("zp-off", !e.isIntersecting), {
      rootMargin: "300px 0px",
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  React.useLayoutEffect(() => {
    const scene = ref.current
    if (!scene || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: { trigger: scene, start: "top top", end: "bottom top", scrub: true },
      })
      const layers = [
        { layer: "1", yPercent: 70 },
        { layer: "2", yPercent: 55 },
        { layer: "3", yPercent: 40 },
        { layer: "4", yPercent: 10 },
      ]
      for (const { layer, yPercent } of layers) {
        tl.to(`[data-parallax-layer="${layer}"]`, { yPercent }, 0)
      }
      // The layers move at different speeds: the words leave before they meet.
      tl.to(".hero-bl p, .hero-br p", { opacity: 0, duration: 0.14 }, 0.05)
        .to(".zp-title", { opacity: 0, duration: 0.3 }, 0.28)
    }, scene)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className={["zp", className].filter(Boolean).join(" ")} {...rest}>
      <style>{CSS}</style>
      <div className="zp-stage">
        <div className="zp-layer" data-parallax-layer="1">
          <img className="zp-img" src={song.hero.sky} alt="" draggable={false} />
        </div>
        <div className="zp-layer zp-giant" data-parallax-layer="2" style={{ "--rise": song.hero.rise } as React.CSSProperties}>
          <img className="zp-img" src={song.hero.giant} alt="" draggable={false} />
          {song.hero.glow?.map((src, i) => (
            <img key={i} className={`zp-img zp-lights${i ? " zp-lights-b" : ""}`} src={src} alt="" draggable={false} />
          ))}
        </div>
        <div className="zp-layer" data-parallax-layer="3">
          <div className="zp-title">{title}</div>
        </div>
        <div className="zp-layer" data-parallax-layer="4">
          <div className="zp-front">
            <div className="zp-img" ref={frame}>
              <img className="zp-ground" src={song.hero.ground} alt="" draggable={false} />
              {song.hero.fire?.map((src, i) => (
                <img key={i} className={`zp-ground zp-lights${i ? " zp-lights-b" : ""}`} src={src} alt="" draggable={false} />
              ))}
            </div>
            <HeroAtmosphere song={song} frame={frame} />
          </div>
        </div>
        <div className="zp-shade" />
      </div>
      {children}
    </section>
  )
}

/** Smooth wheel scrolling for the whole page. Touch keeps its native feel. */
export function useSmoothScroll(enabled: boolean) {
  React.useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const navigating = () => Boolean((window as unknown as { __zaeNavScrolling?: boolean }).__zaeNavScrolling)
    const lenis = new Lenis({
      allowNestedScroll: true,
      // Galleries that use the wheel themselves cancel the event first.
      virtualScroll: ({ event }) => !event.defaultPrevented,
    })
    lenis.on("scroll", ScrollTrigger.update)
    // The time of the frame itself. The clock at the moment this runs differs a little
    // every frame, which would make every step a little too long or too short.
    const frameTime = () => Number(document.timeline?.currentTime ?? performance.now())
    const tick = () => {
      // The menu runs its own scroll animation: drop any leftover momentum.
      if (navigating() && lenis.isScrolling === "smooth") {
        lenis.stop()
        lenis.start()
      }
      lenis.raf(frameTime())
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [enabled])
}
