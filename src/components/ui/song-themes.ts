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
  hero: {
    sky: string
    giant: string
    rise: number
    /** Lights on the giant, taking turns. */
    glow: [string, string] | null
    ground: string
    /** Lights on the ground, taking turns. */
    fire: [string, string] | null
    /** What moves in front of the picture, see hero-atmosphere.tsx. */
    air: {
      kind: "sand" | "stage" | "road"
      /** Flow map of the ground: red and green are the direction, blue is where the ground is free. */
      flow: string
      /** Height of the horizon in the frame, 0 is the top. */
      horizon: number
      /** From colour, to colour, strength. */
      ground: [string, string, number]
      dust: [string, string, number]
      /** Share of the particles in use. */
      amount: number
    }
  }
  /** The hero sky is deep enough for white text on top of it. */
  deepSky: boolean
  /** Which set of section pictures to use: /public/dune/<name>-<scenes>.webp. The outfit on the portrait is one of them: suit-<scenes>. */
  scenes: "battle" | "dyn" | "life"
  /** Section pictures of this song that are inside a building: nothing flies through them. */
  indoors?: string[]
  /** The craft made of dots beside the tools: 12 frames of 100x74, brightness is the size of a dot. */
  dots: string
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
      fire: null,
      air: {
        kind: "sand", flow: "/hero/flow-battle.png", horizon: 0.62,
        ground: ["#ffd9a8", "#fff0d6", 0.5], dust: ["#ff8a3a", "#ffd08a", 0.95], amount: 1,
      },
    },
    deepSky: true,
    scenes: "battle",
    dots: "/dune/ornithopter.png",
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
      "robot-eye": "255 176 104",
    },
  },
  {
    // Video: an orchestra in a golden wooden hall. Here: the same orchestra on a stage of gold, the instruments alone in the light.
    id: "dynasty",
    video: "hsEBQQU4vTs",
    title: "Dynasty (Orchestral Version)",
    short: "Dynasty",
    artist: "MIIA feat. KORK",
    accent: "#86560a",
    bars: ["#6e4408", "#a86f12", "#d79a2c", "#f2cf7c"],
    hero: {
      sky: "/hero/sky-gold.webp",
      giant: "/hero/palace-dyn.webp",
      rise: 0,
      glow: ["/hero/palace-glow-dyn-a.webp", "/hero/palace-glow-dyn-b.webp"],
      ground: "/hero/court-dyn.webp",
      fire: ["/hero/court-glow-dyn-a.webp", "/hero/court-glow-dyn-b.webp"],
      air: {
        kind: "stage", flow: "/hero/flow-dyn.png", horizon: 0.53,
        ground: ["#ffd27a", "#fff3cf", 0.55], dust: ["#e9b04a", "#fff0c0", 0.9], amount: 1,
      },
    },
    deepSky: false,
    scenes: "dyn",
    indoors: ["harvester"], // the concert hall
    dots: "/dune/dots-dyn.png",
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
      "loom-filter": "sepia(.8) saturate(1.5) hue-rotate(-8deg)",
      "song-line": "104 72 22",
      "song-hot": "#a86f12",
      "song-bg": "255 250 238",
      "robot-eye": "255 214 120",
    },
  },
  {
    // Video: fast cars and a summer by the sea. Here: a red car on the coast road to a white city.
    id: "goodlife",
    video: "FG9M0aEpJGE",
    title: "Good Life",
    short: "Good Life",
    artist: "Kehlani & G-Eazy",
    accent: "#b0301b",
    bars: ["#0f6d7a", "#3fb3b0", "#f08a5c", "#cf3d24"],
    hero: {
      sky: "/hero/sky-life.webp",
      giant: "/hero/giant-life.webp",
      rise: 0,
      glow: ["/hero/giant-glow-life-a.webp", "/hero/giant-glow-life-b.webp"],
      ground: "/hero/coast-life.webp",
      fire: ["/hero/coast-glow-life-a.webp", "/hero/coast-glow-life-b.webp"],
      air: {
        kind: "road", flow: "/hero/flow-life.png", horizon: 0.54,
        ground: ["#cdeee9", "#fffaf0", 0.6], dust: ["#d63a6a", "#ff8fa8", 0.95], amount: 0.34,
      },
    },
    deepSky: false,
    scenes: "life",
    indoors: ["harvester"], // the garage
    dots: "/dune/dots-life.png",
    vars: {
      ink: "#0f2a33",
      "ink-rgb": "15 42 51",
      surface: "252 255 252",
      shade: "24 84 96",
      accent: "#b0301b",
      "accent-rgb": "176 48 27",
      "accent-deep": "#7f2010",
      page: "229 241 236",
      "page-bg": "linear-gradient(180deg,#e5f1ec 0%,#d9ece8 40%,#eaf3ea 74%,#f4ead8 100%)",
      "hero-bg": "linear-gradient(#5fb6bf,#bfe2dc 45%,#e5f1ec 78%)",
      "glow-a": "radial-gradient(closest-side,rgba(70,178,184,.24) 0%,rgba(110,196,196,.1) 48%,transparent 100%)",
      "glow-b": "radial-gradient(closest-side,rgba(255,255,250,.8) 0%,rgba(255,252,238,.3) 52%,transparent 100%)",
      "glow-c": "radial-gradient(closest-side,rgba(240,138,92,.18) 0%,rgba(244,168,128,.08) 50%,transparent 100%)",
      "space-bg": "linear-gradient(180deg,rgba(8,50,64,.8) 0%,rgba(20,84,98,.58) 46%,rgba(190,96,66,.4) 100%),url(/hero/sky-life.webp) 50% 0/cover,#2f8390",
      "space-a": "radial-gradient(48% 42% at 14% 26%,rgba(6,44,58,.32) 0%,rgba(10,60,74,.12) 46%,transparent 78%)",
      "space-b": "radial-gradient(46% 38% at 18% 78%,rgba(255,176,130,.24) 0%,rgba(255,170,120,.09) 50%,transparent 80%)",
      "space-c": "radial-gradient(54% 48% at 84% 48%,rgba(200,240,236,.16) 0%,rgba(180,230,226,.07) 48%,transparent 82%)",
      "space-edge": "rgba(6,40,52,.36)",
      "space-ring": "18 92 106",
      dusk: "8 50 64",
      "loom-filter": "sepia(.75) saturate(1.7) hue-rotate(-22deg)",
      "song-line": "24 84 96",
      "song-hot": "#cf3d24",
      "song-bg": "250 255 252",
      "robot-eye": "112 230 220",
    },
  },
]

/** Address of a section picture in the colours of a song. */
export const sceneSrc = (name: string, song: SongTheme) => `/dune/${name}-${song.scenes}.webp`

/** The outfit the portrait changes into. */
export const suitSrc = (song: SongTheme) => sceneSrc("suit", song)

/** Everything a song shows on the screen as it is scrolled now. */
function picturesOf(song: SongTheme) {
  const { hero } = song
  const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")].filter((el) => {
    const { top, bottom } = el.getBoundingClientRect()
    return bottom > 0 && top < window.innerHeight
  })
  return [
    hero.sky, hero.giant, hero.ground, hero.air.flow, ...(hero.glow ?? []), ...(hero.fire ?? []),
    ...scenes.map((el) => sceneSrc(el.dataset.scene ?? "", song)),
  ]
}

/**
 * Steps between the surface (0) and the ink (900) of a song; 950 is deeper than the ink.
 * The chat uses them in place of the zinc greys, see .zae-chat-themed in index.css.
 */
const TONES: Record<number, number> = {
  0: 0, 50: 0.025, 100: 0.06, 200: 0.13, 300: 0.22, 400: 0.52, 500: 0.66, 600: 0.76, 700: 0.85, 800: 0.93, 900: 1,
}

/** "255 248 238" as "35 100% 97%", the form the shadcn colours use. */
function toHsl(rgb: string): string {
  const [r, g, b] = rgb.split(" ").map((c) => Number(c) / 255)
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  const l = max - d / 2
  const h = d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
  return `${(h * 60).toFixed(1)} ${(s * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%`
}

function toneVars({ surface, "ink-rgb": inkRgb }: Record<string, string>): Record<string, string> {
  const from = surface.split(" ").map(Number)
  const ink = inkRgb.split(" ").map(Number)
  const tones: Record<string, string> = { "tone-950": ink.map((c) => Math.round(c * 0.62)).join(" ") }
  for (const [step, t] of Object.entries(TONES)) {
    tones[`tone-${step}`] = from.map((c, i) => Math.round(c + (ink[i] - c) * t)).join(" ")
  }
  for (const step of [0, 100, 200, 500, 900]) tones[`tone-${step}-hsl`] = toHsl(tones[`tone-${step}`])
  return tones
}

const block = (selector: string, song: SongTheme) =>
  `${selector}{${Object.entries({ ...song.vars, ...toneVars(song.vars) }).map(([k, v]) => `--${k}:${v}`).join(";")}}`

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

// Holds on to the images themselves: only then can the page show them without asking the server again.
const loaded = new Map<string, { img: HTMLImageElement; ready: Promise<unknown> }>()
function load(src: string) {
  const known = loaded.get(src)
  if (known) return known.ready
  const img = new Image()
  img.src = src
  const ready = img.decode().catch(() => loaded.delete(src))
  loaded.set(src, { img, ready })
  return ready
}

/** Scenes that draw themselves: fetch what a song needs, and with `now` have it ready to be shown. */
type Scene = (song: SongTheme, now: boolean) => Promise<unknown> | undefined
const drawn = new Set<Scene>()
export const onSongAhead = (scene: Scene) => {
  drawn.add(scene)
  return () => void drawn.delete(scene)
}
const ahead = (song: SongTheme, now: boolean) =>
  Promise.all([
    ...picturesOf(song).map(load),
    ...[...drawn].map((scene) => scene(song, now)?.catch(() => undefined)),
  ])

/** Fetches the pictures the other songs would show now, so that choosing one does not have to wait for them. */
export async function prepareSongs() {
  for (const song of SONGS) if (song !== current) await ahead(song, false)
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
    ahead(song, true),
    new Promise((done) => setTimeout(done, 6000)),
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
