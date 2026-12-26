import * as React from "react"
import { SONGS, showSong, useSong, type SongTheme } from "@/components/ui/song-themes"

const ORIGIN = "https://www.youtube-nocookie.com"
const ENDED = 0
const PLAYING = 1
const BUFFERING = 3

const PLAY = JSON.stringify({ event: "command", func: "playVideo", args: [], id: "zae-song", channel: "widget" })

const CSS = `
.zsong{position:relative;isolation:isolate}
.zsong-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:38px;min-width:38px;padding:0 11px;border-radius:9999px;border:1px solid rgb(var(--song-line) / .34);background:rgb(var(--song-bg) / .62);color:var(--ink);font-size:13px;font-weight:600;cursor:pointer;transition:border-color .25s,background .25s}
.zsong-btn:hover,.zsong-btn[aria-expanded="true"]{border-color:var(--song-hot);background:rgb(var(--song-bg) / .9)}
.zsong-btn:focus-visible,.zsong-x:focus-visible{outline:2px solid var(--song-hot);outline-offset:2px}
.zsong-eq{display:flex;align-items:flex-end;gap:2px;width:14px;height:14px}
.zsong-eq i{width:2px;height:100%;border-radius:1px;transform-origin:bottom;transform:scaleY(.3)}
.zsong-eq i:nth-child(2){transform:scaleY(.75)}
.zsong-eq i:nth-child(3){transform:scaleY(.5)}
.zsong-eq i:nth-child(4){transform:scaleY(.9)}
.zsong-eq.is-on i{animation:zsongEq .62s ease-in-out infinite alternate}
.zsong-eq.is-on i:nth-child(2){animation-duration:.46s}
.zsong-eq.is-on i:nth-child(3){animation-duration:.54s}
.zsong-eq.is-on i:nth-child(4){animation-duration:.4s}
@keyframes zsongEq{from{transform:scaleY(.2)}to{transform:scaleY(1)}}
.zsong-card{position:absolute;z-index:1;top:calc(100% + 12px);right:calc(-1 * var(--song-after,0px));width:284px;max-width:calc(100vw - 36px);overflow:hidden;border-radius:18px;border:1px solid rgb(var(--song-line) / .28);background:rgb(var(--surface));box-shadow:0 22px 60px rgb(var(--shade) / .4);animation:zsongIn .3s cubic-bezier(.16,1,.3,1)}
@keyframes zsongIn{from{opacity:0;transform:translateY(-8px)}}
.zsong-head{display:flex;align-items:center;gap:10px;padding:11px 8px 11px 14px;color:var(--ink)}
.zsong-head p{margin:0;font-size:13px;font-weight:600;line-height:1.35}
.zsong-head p+p{font-size:12px;font-weight:400;color:rgb(var(--ink-rgb) / 0.79)}
.zsong-act{margin-left:auto;flex:none;display:flex}
.zsong-x{flex:none;display:grid;place-items:center;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:rgb(var(--ink-rgb) / 0.87);font-size:20px;line-height:1;cursor:pointer}
.zsong-x:hover{background:rgb(var(--surface) / 0.58);color:var(--ink)}
.zsong-card iframe{display:block;width:100%;height:200px;border:0;background:#000}
.zsong-err{display:block;padding:12px 14px;font-size:13px;color:var(--ink);text-decoration:underline}
.zsong-list{display:flex;gap:6px;margin:0;padding:8px;list-style:none}
.zsong-list li{flex:1;min-width:0}
.zsong-pick{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:42px;border-radius:11px;border:1px solid transparent;background:rgb(var(--surface) / 0.46);color:rgb(var(--ink-rgb) / 0.85);font-size:13px;font-weight:600;cursor:pointer}
.zsong-pick:hover{background:rgb(var(--surface) / 0.58);color:var(--ink)}
.zsong-pick[aria-pressed="true"]{border-color:rgb(var(--song-line) / .5);color:var(--ink)}
.zsong-pick:focus-visible{outline:2px solid var(--song-hot);outline-offset:2px}
.zsong-pick i{flex:none;width:14px;height:14px;border-radius:50%}
/* Put away: the same card shrinks to the button and the clip keeps playing inside it. */
.zsong-card.is-mini{z-index:-1;top:0;right:0;width:100%;height:100%;border:0;border-radius:9999px;background:none;box-shadow:none;pointer-events:none;animation:none}
.zsong-card.is-mini>:not(iframe){display:none}
.zsong:not(.has-clip) .zsong-card.is-mini{opacity:0}
.zsong-card.is-mini iframe{position:absolute;left:50%;top:50%;width:284px;height:200px;transform:translate(-50%,-50%) scale(.44)}
.zsong.has-clip .zsong-btn{background:rgb(var(--song-bg) / .66);border-color:var(--song-hot)}
@media(max-width:1239px){.zsong-label{display:none}.zsong-btn{padding:0}}
@media(prefers-reduced-motion:reduce){.zsong-eq.is-on i,.zsong-card{animation:none}}
`

/**
 * Plays the songs that colour the site: choosing one, or reaching the next one
 * in the list, repaints the page. The song starts by itself as the page opens.
 * Browsers that only allow sound after a visitor has touched the page get it with
 * the first click, tap or key instead. Closing the card puts it away inside the
 * button, where the clip and the music go on until someone pauses it.
 */
export function SongPlayer() {
  const song = useSong()
  const [open, setOpen] = React.useState(false)
  const [started, setStarted] = React.useState(false)
  const [playing, setPlaying] = React.useState(false)
  const [failed, setFailed] = React.useState(false)
  const [firstVideo, setFirstVideo] = React.useState(song.video)
  const frame = React.useRef<HTMLIFrameElement>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const button = React.useRef<HTMLButtonElement>(null)
  const chosen = React.useRef(song)
  const heard = React.useRef(false) // the chosen song has started, so an "ended" is about it
  const waiting = React.useRef(true) // nothing has been heard yet since the page opened

  const post = (msg: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(msg), ORIGIN)
  const command = (func: string, args: unknown[]) =>
    post({ event: "command", func, args, id: "zae-song", channel: "widget" })

  const show = () => {
    // The card lines up with the end of the bar, not with the button.
    const box = root.current?.getBoundingClientRect()
    const bar = root.current?.parentElement?.getBoundingClientRect()
    if (box && bar) root.current?.style.setProperty("--song-after", `${Math.max(0, Math.round(bar.right - box.right))}px`)
    if (!started) {
      chosen.current = song
      heard.current = false
      setFirstVideo(song.video)
      setStarted(true)
    }
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    button.current?.focus({ preventScroll: true })
  }

  // Fetch the player once the page itself is there; it starts to play on its own.
  React.useEffect(() => {
    let timer = 0
    const begin = () => {
      timer = window.setTimeout(() => setStarted(true), 300)
    }
    if (document.readyState === "complete") begin()
    else window.addEventListener("load", begin, { once: true })
    return () => {
      window.removeEventListener("load", begin)
      window.clearTimeout(timer)
    }
  }, [])

  // Where the browser held the sound back, the first touch of the page gives it.
  React.useEffect(() => {
    const moments = ["pointerdown", "pointerup", "keydown", "click"] as const
    const start = () => {
      if (waiting.current) frame.current?.contentWindow?.postMessage(PLAY, ORIGIN)
      else stop()
    }
    const stop = () => moments.forEach((m) => window.removeEventListener(m, start, true))
    moments.forEach((m) => window.addEventListener(m, start, true))
    return stop
  }, [])

  // Anywhere else on the page puts the card away too.
  React.useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      button.current?.focus({ preventScroll: true })
    }
    document.addEventListener("pointerdown", away)
    document.addEventListener("keydown", escape)
    return () => {
      document.removeEventListener("pointerdown", away)
      document.removeEventListener("keydown", escape)
    }
  }, [open])

  const choose = (next: SongTheme) => {
    if (next === chosen.current) return
    chosen.current = next
    heard.current = false
    setFailed(false)
    command("loadVideoById", [next.video])
    const box = button.current?.getBoundingClientRect()
    void showSong(next, box && box.left + box.width / 2, box && box.top + box.height / 2)
  }

  const onState = (state: number) => {
    const ended = state === ENDED && heard.current
    if (state === PLAYING) {
      heard.current = true
      waiting.current = false
    }
    setPlaying(state === PLAYING || state === BUFFERING)
    if (ended) choose(SONGS[(SONGS.indexOf(chosen.current) + 1) % SONGS.length])
  }
  const onStateRef = React.useRef(onState)
  React.useEffect(() => {
    onStateRef.current = onState
  })

  React.useEffect(() => {
    if (!started) return
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return
      let data: { event?: string; info?: unknown }
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data
      } catch {
        return
      }
      if (data?.event === "onError") {
        setFailed(true)
        setPlaying(false)
        return
      }
      const info = data?.info as { playerState?: number } | number | null | undefined
      const state = data?.event === "onStateChange" ? info : typeof info === "object" ? info?.playerState : undefined
      if (typeof state === "number") onStateRef.current(state)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [started])

  // Lets the lights on the astronaut run livelier while the song plays.
  React.useEffect(() => {
    document.documentElement.classList.toggle("zae-playing", playing)
    return () => document.documentElement.classList.remove("zae-playing")
  }, [playing])

  // Asks the player to report its state (same handshake as YouTube's own script).
  const listen = () => {
    post({ event: "listening", id: "zae-song", channel: "widget" })
    for (const name of ["onStateChange", "onError"]) command("addEventListener", [name])
    // Another song was chosen while the player was still loading.
    if (chosen.current.video !== firstVideo) command("loadVideoById", [chosen.current.video])
  }

  return (
    <div ref={root} className={`zsong${started && !open && playing ? " has-clip" : ""}`}>
      <style>{CSS}</style>
      <button
        ref={button}
        type="button"
        className="zsong-btn"
        aria-expanded={open}
        aria-label={open ? "Hide the player" : playing ? `Show the player, ${song.short} is playing` : `Play the song ${song.short}`}
        onClick={open ? close : show}
      >
        <span className={`zsong-eq${playing ? " is-on" : ""}`} aria-hidden="true">
          {song.bars.map((color, i) => (
            <i key={i} style={{ background: color }} />
          ))}
        </span>
        <span className="zsong-label">{song.short}</span>
      </button>

      {started && (
        <div
          className={`zsong-card${open ? "" : " is-mini"}`}
          aria-hidden={!open}
          role="region"
          aria-label="Song player"
        >
          <div className="zsong-head">
            <div>
              <p>{song.title}</p>
              <p>{song.artist}</p>
            </div>
            <div className="zsong-act">
              <button type="button" className="zsong-x" aria-label={playing ? "Pause the music" : "Play the music"} onClick={() => command(playing ? "pauseVideo" : "playVideo", [])}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <path d={playing ? "M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z" : "M3 1.2 12 7l-9 5.8z"} />
                </svg>
              </button>
              <button type="button" className="zsong-x zsong-hide" aria-label="Hide the player, the music goes on" onClick={close}>
                ×
              </button>
            </div>
          </div>
          <iframe
            ref={frame}
            tabIndex={open ? undefined : -1}
            onLoad={listen}
            title="Song on YouTube"
            src={`${ORIGIN}/embed/${firstVideo}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          {failed && (
            <a className="zsong-err" href={`https://www.youtube.com/watch?v=${song.video}`} target="_blank" rel="noopener noreferrer">
              It can’t play here. Listen on YouTube
            </a>
          )}
          <ul className="zsong-list">
            {SONGS.map((s) => (
              <li key={s.id}>
                <button type="button" className="zsong-pick" aria-pressed={s === song} onClick={() => choose(s)}>
                  <i style={{ background: `linear-gradient(135deg, ${s.bars[1]}, ${s.bars[3]})` }} aria-hidden="true" />
                  {s.short}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
