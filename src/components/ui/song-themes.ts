import { useSyncExternalStore } from "react"
import { flushSync } from "react-dom"

export interface SongTheme {
  id: string
  /** YouTube video id. */
  video: string
  title: string
  short: string
  artist: string
  accent: string
  /** Bars of the small equalizer, also the swatch in the song list. */
  bars: [string, string, string, string]
  /** Hero pictures, back to front, in one 2000x1906 frame. `rise` moves the giant up on upright screens, as a part of it. */
  hero: { sky: string; giant: string; rise: number; glow: [string, string] | null; ground: string }
  /** Someone standing on the ground, if the ground picture does not already have them. */
  figure: { src: string; lights: [string, string] } | null
  /** The hero sky is deep enough for white text on top of it. */
  deepSky: boolean
  /** Which set of section pictures to use: /public/dune/<name>-<scenes>.webp. */
  scenes: "battle" | "gold"
  /** CSS custom properties, without the leading dashes. */
  vars: Record<string, string>
}

/** To add a song: add an entry here with its pictures. Everything else follows from it. */
export const SONGS: SongTheme[] = [
  {
    // Video: a lone warrior in front of a horned giant, under a burning sky.
    id: "battlecry",
    video: "zIRszCXKzGc",
    title: "Battlecry (Heart of Courage)",
    short: "Battlecry",
    artist: "Jim Yosef & Scarlett",
    accent: "#a33a12",
    bars: ["#7c2414", "#b8401a", "#dd6a2c", "#f0a45e"],
    hero: {
      sky: "/hero/sky-battle.webp",
      giant: "/hero/titan.webp",
      rise: 0.06,
      glow: ["/hero/titan-glow-a.webp", "/hero/titan-glow-b.webp"],
      ground: "/hero/warrior.webp",
    },
    figure: null,
    deepSky: true,
    scenes: "battle",
    vars: {
      ink: "#2b1710",
      "ink-rgb": "43 23 16",
      surface: "255 248 238",
      shade: "112 52 26",
      accent: "#a33a12",
      "accent-rgb": "163 58 18",
      "accent-deep": "#7c2414",
      page: "240 220 196",
      "page-bg": "linear-gradient(180deg,#f0dcc4 0%,#eed6ba 40%,#f1ddc4 74%,#ebd0b1 100%)",
      "hero-bg": "linear-gradient(#b8412f,#e98f62 45%,#f0dcc4 78%)",
      "glow-a": "radial-gradient(closest-side,rgba(232,120,60,.24) 0%,rgba(232,140,80,.1) 48%,transparent 100%)",
      "glow-b": "radial-gradient(closest-side,rgba(255,246,228,.75) 0%,rgba(255,240,216,.28) 52%,transparent 100%)",
      "glow-c": "radial-gradient(closest-side,rgba(206,84,44,.16) 0%,rgba(226,130,80,.08) 50%,transparent 100%)",
      "space-bg": "linear-gradient(180deg,rgba(84,20,12,.56) 0%,rgba(120,36,20,.16) 46%,rgba(120,36,20,.06) 100%),url(/hero/sky-battle.webp) 50% 0/cover,#b8492f",
      "space-a": "radial-gradient(48% 42% at 14% 26%,rgba(96,20,14,.3) 0%,rgba(110,30,18,.12) 46%,transparent 78%)",
      "space-b": "radial-gradient(46% 38% at 18% 78%,rgba(255,180,110,.22) 0%,rgba(255,170,100,.08) 50%,transparent 80%)",
      "space-c": "radial-gradient(54% 48% at 84% 48%,rgba(255,206,150,.16) 0%,rgba(255,190,130,.07) 48%,transparent 82%)",
      "space-edge": "rgba(74,16,10,.34)",
      "space-ring": "124 40 24",
      dusk: "96 26 14",
      "loom-filter": "none",
      "song-line": "112 52 26",
      "song-hot": "#b8401a",
      "song-bg": "255 246 234",
    },
  },
  {
    // Video: an orchestra in a golden wooden hall. Here: morning in front of a sun gate.
    id: "dynasty",
    video: "hsEBQQU4vTs",
    title: "Dynasty (Orchestral Version)",
    short: "Dynasty",
    artist: "MIIA feat. KORK",
    accent: "#86560a",
    bars: ["#6e4408", "#a86f12", "#d79a2c", "#f2cf7c"],
    hero: { sky: "/hero/sky-gold.webp", giant: "/hero/palace.webp", rise: 0, glow: null, ground: "/hero/ground-gold.webp" },
    figure: { src: "/hero/astronaut-gold.webp", lights: ["/hero/lights-gold-a.webp", "/hero/lights-gold-b.webp"] },
    deepSky: false,
    scenes: "gold",
    vars: {
      ink: "#2e1f0c",
      "ink-rgb": "46 31 12",
      surface: "255 252 243",
      shade: "104 72 22",
      accent: "#86560a",
      "accent-rgb": "134 86 10",
      "accent-deep": "#5f3c06",
      page: "244 232 206",
      "page-bg": "linear-gradient(180deg,#f4e8ce 0%,#f1e1c0 40%,#f5ead1 74%,#eeddb8 100%)",
      "hero-bg": "linear-gradient(#a9b5a8,#ecd29a 45%,#f4e8ce 78%)",
      "glow-a": "radial-gradient(closest-side,rgba(226,170,60,.26) 0%,rgba(230,184,90,.1) 48%,transparent 100%)",
      "glow-b": "radial-gradient(closest-side,rgba(255,254,244,.8) 0%,rgba(255,250,228,.3) 52%,transparent 100%)",
      "glow-c": "radial-gradient(closest-side,rgba(120,150,146,.16) 0%,rgba(150,170,160,.08) 50%,transparent 100%)",
      "space-bg": "linear-gradient(180deg,rgba(66,38,8,.74) 0%,rgba(110,68,14,.5) 46%,rgba(140,90,20,.36) 100%),url(/hero/sky-gold.webp) 50% 0/cover,#a87a30",
      "space-a": "radial-gradient(48% 42% at 14% 26%,rgba(70,40,8,.3) 0%,rgba(90,54,14,.12) 46%,transparent 78%)",
      "space-b": "radial-gradient(46% 38% at 18% 78%,rgba(255,222,140,.22) 0%,rgba(255,214,130,.08) 50%,transparent 80%)",
      "space-c": "radial-gradient(54% 48% at 84% 48%,rgba(255,232,170,.16) 0%,rgba(255,224,150,.07) 48%,transparent 82%)",
      "space-edge": "rgba(58,32,6,.34)",
      "space-ring": "112 72 18",
      dusk: "66 38 8",
      "loom-filter": "sepia(.5) saturate(1.3) hue-rotate(-8deg)",
      "song-line": "104 72 22",
      "song-hot": "#a86f12",
      "song-bg": "255 250 238",
    },
  },
]

/** Address of a section picture in the colours of a song. */
export const sceneSrc = (name: string, song: SongTheme) => `/dune/${name}-${song.scenes}.webp`

/** Everything a song shows on the screen as it is scrolled now. */
function picturesOf(song: SongTheme) {
  const { hero, figure } = song
  const scenes = [...document.querySelectorAll<HTMLImageElement>("img[data-scene]")].filter((img) => {
    const { top, bottom } = img.getBoundingClientRect()
    return bottom > 0 && top < window.innerHeight
  })
  return [
    hero.sky, hero.giant, hero.ground, ...(hero.glow ?? []),
    ...(figure ? [figure.src, ...figure.lights] : []),
    ...scenes.map((img) => sceneSrc(img.dataset.scene ?? "", song)),
  ]
}

const block = (selector: string, song: SongTheme) =>
  `${selector}{${Object.entries(song.vars).map(([k, v]) => `--${k}:${v}`).join(";")}}`

export const SONG_CSS = [
  block(":root", SONGS[0]),
  ...SONGS.slice(1).map((s) => block(`:root[data-song="${s.id}"]`, s)),
  // The new colours open as a circle from the button; the old page stays underneath.
  `::view-transition{pointer-events:none}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
::view-transition-new(root){clip-path:circle(0 at var(--wave-x,50%) var(--wave-y,0))}`,
].join("\n")

let current = SONGS[0]
let request = 0
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}
const snapshot = () => current

export const useSong = () => useSyncExternalStore(subscribe, snapshot, snapshot)

const loaded = new Map<string, Promise<unknown>>()
function load(src: string) {
  let p = loaded.get(src)
  if (!p) {
    const img = new Image()
    img.src = src
    p = img.decode().catch(() => loaded.delete(src))
    loaded.set(src, p)
  }
  return p
}

function apply(song: SongTheme) {
  current = song
  document.documentElement.dataset.song = song.id
  flushSync(() => listeners.forEach((fn) => fn()))
}

type ViewTransition = { ready: Promise<void>; finished: Promise<void> }
type TransitionDocument = Document & { startViewTransition?: (update: () => void) => ViewTransition }

/** Repaints the site in the colours of a song, spreading from the given point. */
export async function showSong(song: SongTheme, x = window.innerWidth / 2, y = 0) {
  const mine = ++request
  if (song === current) return
  // Have the pictures ready first, so the new scene is never half there. Do not wait forever.
  await Promise.race([
    Promise.all(picturesOf(song).map(load)),
    new Promise((done) => setTimeout(done, 2500)),
  ])
  if (mine !== request) return

  const doc = document as TransitionDocument
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!doc.startViewTransition || calm || document.hidden) return apply(song)

  const root = document.documentElement
  root.style.setProperty("--wave-x", `${x}px`)
  root.style.setProperty("--wave-y", `${y}px`)
  const wave = doc.startViewTransition(() => apply(song))
  try {
    await wave.ready
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.ceil(reach) + 4}px at ${x}px ${y}px)`] },
      { duration: 900, easing: "cubic-bezier(.45,0,.2,1)", fill: "both", pseudoElement: "::view-transition-new(root)" },
    )
    await wave.finished
  } catch {
    // Skipped, for example because the tab was hidden: the colours are applied anyway.
  }
}
