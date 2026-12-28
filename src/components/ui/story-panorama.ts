/**
 * The world around the storyline. Every song has one picture of a full turn, and
 * this looks at it through a real camera on the graphics card, so turning feels
 * like turning your head and not like a strip sliding by.
 *
 * It is a single triangle with one texture lookup: cheaper than the stack of
 * gradients and star layers it covers.
 */

/** What the pictures hold: a full turn, from this far below the horizon to this far above. */
const LOW = -30
const HIGH = 60

/** Where the story starts to look, in degrees to the right of the middle of the picture. */
const START = -16
/** Degrees turned from the start of the story to its end: as fast as the cards pass, no faster. */
const JOURNEY = 250
/** Degrees per second the view wanders by itself. */
const DRIFT = 0.8
/** Milliseconds the view takes to catch up with most of a movement. */
const EASE = 130
/** Rows of the picture handed to the graphics card at a time, so that no frame has to wait for all of it. */
const STRIP = 256

const RAD = Math.PI / 180
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

const VERTEX = `#version 300 es
out vec2 at;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  at = p;
  gl_Position = vec4(p, 0.0, 1.0);
}`

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 at;
out vec4 color;
uniform sampler2D world;
uniform vec2 lens;   // tangents of half the angles of view
uniform vec2 tilt;   // cosine and sine of the angle up
uniform float turn;  // in full turns
uniform vec3 dusk;
void main(){
  vec2 p = at * lens;
  float ahead = tilt.x - p.y * tilt.y;
  float up = tilt.y + p.y * tilt.x;
  float u = atan(p.x, ahead) * ${(1 / (2 * Math.PI)).toFixed(8)} + turn;
  float v = (${(HIGH * RAD).toFixed(6)} - atan(up, length(vec2(p.x, ahead)))) * ${(1 / ((HIGH - LOW) * RAD)).toFixed(6)};
  vec3 c = texture(world, vec2(u, v)).rgb;
  // Darker towards the top, most of all behind the white heading, and a little round the edges.
  float top = smoothstep(0.1, 1.0, at.y);
  float head = top * smoothstep(0.35, -0.9, at.x);
  float edge = smoothstep(0.75, 1.7, length(at));
  c = mix(c, dusk, min(0.78, 0.26 * top + 0.44 * head + 0.3 * edge));
  color = vec4(c, 1.0);
}`

export interface Panorama {
  /** 0 at the start of the story, 1 at its end. */
  travel(story: number): void
  /** Turns by hand, in pixels of the screen. */
  drag(dx: number, dy: number): void
  /** Where the pointer is, from -1 to 1 in both directions. */
  lean(x: number, y: number): void
  /** Gets the picture of a song ready; `upload` also hands it to the graphics card. */
  prepare(scenes: string, upload: boolean): Promise<unknown>
  /** Changes to the world of a song, at once if it is ready. */
  show(scenes: string, dusk: string): void
  /** Only draws while it can be seen. */
  live(on: boolean): void
  resize(): void
  destroy(): void
}

interface Events {
  /** The first world is on the screen. */
  onReady: () => void
  /** The picture did not come: something else has to be shown. */
  onFail: () => void
  /** The graphics card reset itself; `onReady` follows once the world is back. */
  onLoss: () => void
}

export function createPanorama(canvas: HTMLCanvasElement, { onReady, onFail, onLoss }: Events): Panorama | null {
  const gl = canvas.getContext("webgl2", {
    alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance",
  })
  if (!gl || typeof createImageBitmap !== "function") return null

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const small =
    window.matchMedia("(pointer: coarse), (max-width: 900px)").matches || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 6144
  const address = (scenes: string) => `/dune/pano-${scenes}${small ? "-m" : ""}.webp`

  let place: Record<"lens" | "tilt" | "turn" | "dusk", WebGLUniformLocation | null>
  const build = () => {
    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)
      if (!shader) return false
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false
    gl.useProgram(program)
    gl.bindVertexArray(gl.createVertexArray())
    const find = (name: string) => gl.getUniformLocation(program, name)
    place = { lens: find("lens"), tilt: find("tilt"), turn: find("turn"), dusk: find("dusk") }
    return true
  }
  if (!build()) return null

  // ---- pictures ---------------------------------------------------------------
  const files = new Map<string, Promise<Blob>>()
  const worlds = new Map<string, { texture?: WebGLTexture; ready: Promise<void> }>()
  let gone = false
  let live = false
  let wanted = ""
  let shown = ""

  const fetchFile = (scenes: string) => {
    let file = files.get(scenes)
    if (!file) {
      file = fetch(address(scenes)).then((answer) => {
        // A server that answers a missing file with the page itself is no picture either.
        if (!answer.ok || !answer.headers.get("content-type")?.startsWith("image/")) throw new Error("no panorama")
        return answer.blob()
      })
      file.catch(() => files.delete(scenes))
      files.set(scenes, file)
    }
    return file
  }

  const breath = () => new Promise((done) => (document.hidden ? setTimeout(done, 16) : requestAnimationFrame(done)))

  const upload = async (scenes: string) => {
    const picture = await createImageBitmap(await fetchFile(scenes), { premultiplyAlpha: "none", colorSpaceConversion: "none" })
    const texture = gl.createTexture()
    try {
      const { width, height } = picture
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, width, height)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      for (let y = 0; y < height; y += STRIP) {
        const rows = Math.min(STRIP, height - y)
        const strip = await createImageBitmap(picture, 0, y, width, rows)
        await breath()
        if (gone || gl.isContextLost()) throw new Error("gone")
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, gl.RGBA, gl.UNSIGNED_BYTE, strip)
        strip.close()
      }
    } catch (error) {
      gl.deleteTexture(texture)
      throw error
    } finally {
      picture.close()
    }
    return texture
  }

  const load = (scenes: string) => {
    let world = worlds.get(scenes)
    if (!world) {
      const next: { texture?: WebGLTexture; ready: Promise<void> } = {
        ready: upload(scenes).then((texture) => {
          next.texture = texture
        }),
      }
      next.ready.catch(() => {
        if (worlds.get(scenes) === next) worlds.delete(scenes)
      })
      worlds.set(scenes, next)
      world = next
    }
    return world.ready
  }

  /** Puts the wanted world on the screen, if it has arrived. */
  const settle = () => {
    const texture = worlds.get(wanted)?.texture
    if (!texture || gone) return
    const first = !shown
    shown = wanted
    for (const [scenes, world] of worlds) {
      if (scenes === shown || !world.texture) continue
      gl.deleteTexture(world.texture)
      worlds.delete(scenes)
    }
    draw()
    if (first) onReady()
    wake()
  }

  // ---- the view ---------------------------------------------------------------
  const view = { turn: 0, tilt: 0 }
  const goal = { story: 0, turn: 0, tilt: 0, leanX: 0, leanY: 0, drift: 0 }
  let half = 31
  let base = 13
  let perPixel = 0.1
  let color = [0, 0, 0]
  let raf = 0
  let last = 0
  let drawnAt = 0

  const target = () => {
    const turn = START + goal.story * JOURNEY + goal.turn + goal.leanX * 2.4 + goal.drift
    // Never past the upper or lower edge of the picture.
    const tilt = clamp(base + goal.tilt - goal.leanY * 1.6, half + LOW + 1, HIGH - half - 1)
    return { turn, tilt }
  }

  const draw = () => {
    const texture = worlds.get(shown)?.texture
    if (!texture || gl.isContextLost()) return
    // Another world may be on its way to the graphics card in between.
    gl.bindTexture(gl.TEXTURE_2D, texture)
    const tan = Math.tan(half * RAD)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(place.lens, (tan * canvas.width) / canvas.height, tan)
    gl.uniform2f(place.tilt, Math.cos(view.tilt * RAD), Math.sin(view.tilt * RAD))
    const turns = view.turn / 360 + 0.5
    gl.uniform1f(place.turn, turns - Math.floor(turns))
    gl.uniform3f(place.dusk, color[0], color[1], color[2])
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const frame = (now: number) => {
    raf = 0
    if (!live || !shown) return
    const passed = Math.min(64, now - last)
    last = now
    if (!calm) goal.drift += (DRIFT * passed) / 1000
    const to = target()
    const step = calm ? 1 : 1 - Math.exp(-passed / EASE)
    const turn = view.turn + (to.turn - view.turn) * step
    const tilt = view.tilt + (to.tilt - view.tilt) * step
    const moved = Math.max(Math.abs(turn - view.turn), Math.abs(tilt - view.tilt))
    view.turn = turn
    view.tilt = tilt
    // Wandering alone needs no more than 60 pictures a second; following a hand or a scroll gets every one.
    if (moved > 0.03 || (moved > 0 && now - drawnAt > 15)) {
      drawnAt = now
      draw()
    }
    if (!calm || moved > 0.002) raf = requestAnimationFrame(frame)
  }

  const wake = () => {
    if (raf || !live || !shown) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }

  const resize = () => {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return
    const sharp = Math.min(small ? 1.5 : 1.25, window.devicePixelRatio || 1)
    canvas.width = Math.round(width * sharp)
    canvas.height = Math.round(height * sharp)
    // Upright screens look higher and wider, or they would only see a slit of the world.
    half = width < height ? 36 : 31
    base = width < height ? 11 : 13
    perPixel = (Math.atan(Math.tan(half * RAD) / (height / 2)) / RAD)
    view.tilt = target().tilt
    draw()
  }

  // ---- a graphics card that resets itself -----------------------------------------
  const onLost = (event: Event) => {
    event.preventDefault()
    cancelAnimationFrame(raf)
    raf = 0
    worlds.clear()
    shown = ""
    onLoss()
  }
  const onRestored = () => {
    if (gone || !build() || !wanted) return
    load(wanted).then(settle, () => undefined)
  }
  canvas.addEventListener("webglcontextlost", onLost)
  canvas.addEventListener("webglcontextrestored", onRestored)

  resize()

  return {
    travel(story) {
      goal.story = story
      if (!live) {
        // Out of sight: be there already when it comes into view.
        view.turn = target().turn
      }
      wake()
    },
    drag(dx, dy) {
      goal.turn -= dx * perPixel
      goal.tilt = clamp(goal.tilt + dy * perPixel, half + LOW + 1 - base, HIGH - half - 1 - base)
      wake()
    },
    lean(x, y) {
      if (calm) return
      goal.leanX = x
      goal.leanY = y
      wake()
    },
    prepare: (scenes, now) => (now ? load(scenes) : fetchFile(scenes)),
    show(scenes, dusk) {
      wanted = scenes
      color = dusk.split(" ").map((c) => Number(c) / 255)
      if (worlds.get(scenes)?.texture) settle()
      else {
        load(scenes).then(
          () => wanted === scenes && settle(),
          () => !gone && !shown && wanted === scenes && !gl.isContextLost() && onFail(),
        )
      }
    },
    live(on) {
      if (live === on) return
      live = on
      if (on) {
        view.turn = target().turn
        draw()
        wake()
      }
    },
    resize,
    destroy() {
      gone = true
      cancelAnimationFrame(raf)
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", onRestored)
      for (const { texture } of worlds.values()) if (texture) gl.deleteTexture(texture)
      worlds.clear()
    },
  }
}
