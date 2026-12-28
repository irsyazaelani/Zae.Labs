import * as React from "react"
import type { SongTheme } from "@/components/ui/song-themes"

/**
 * What moves in front of the hero picture, on one small WebGL canvas:
 * the ground (wind over sand, light on the stage, water on the road) follows a
 * flow map, and a particle system lives in the air above it.
 *
 * Flow map: red and green are the direction, blue is where the ground is free.
 * Everything is worked out on the graphics card. It draws 30 times a second,
 * and only while the hero is on the screen.
 */

const QUAD = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`

const GROUND = `precision highp float;varying vec2 v;
uniform sampler2D map;uniform vec4 frame;uniform float t,power,kind,horizon;uniform vec3 a,b;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n(p)*.58+n(p*2.13+7.7)*.28+n(p*4.31+3.1)*.14;}
float look(vec2 p){
  if(kind<.5)return smoothstep(.50,.80,fbm(p*vec2(.55,3.2)));
  if(kind<1.5)return smoothstep(.48,.84,fbm(p*vec2(1.15,.32)));
  return pow(1.-abs(fbm(p*vec2(1.5,1.1))*2.-1.),15.);
}
void main(){
  vec2 uv=vec2(v.x*frame.z+frame.x,(1.-v.y)*frame.w+frame.y);
  if(uv.y<horizon||uv.x<0.||uv.x>1.||uv.y>1.)discard;
  vec3 m=texture2D(map,uv).rgb;if(m.b<.02)discard;
  float z=1./(uv.y-horizon+.035);vec2 p=vec2((uv.x-.5)*z*1.9,z)*1.6;
  vec2 d=(m.rg*2.-1.)*1.7;
  float s=t*(kind<.5?.34:.16),x=fract(s),y=fract(s+.5);
  float k=mix(look(p-d*x),look(p-d*y+4.7),abs(x*2.-1.));
  float e=k*m.b*power*smoothstep(horizon,horizon+.05,uv.y);
  gl_FragColor=vec4(mix(a,b,k)*e,e);
}`

const POINTS = `attribute vec4 s;varying vec4 c;varying float r;
uniform float t,kind,px,power;uniform vec2 size;uniform vec3 a,b;
void main(){
  float speed=kind<.5?.10+s.z*.14:kind<1.5?.035+s.z*.04:.05+s.z*.05;
  float l=fract(t*speed+s.w);vec2 p;float big;
  if(kind<.5){p=vec2(s.x+l*(.10+.16*s.y)+.018*sin(t*1.7+s.w*40.),.02+l*(.45+.5*s.y));big=1.7+4.2*s.z*s.z;}
  else if(kind<1.5){p=vec2(s.x+.03*sin(t*.35+s.w*30.),s.y+.05*sin(t*.27+s.z*20.));big=1.5+3.6*s.z*s.z;}
  else{p=vec2(fract(s.x+l*.42+.03*sin(t*1.1+s.w*20.)),1.06-l*1.14);big=5.+6.*s.z;}
  float fade=smoothstep(0.,.12,l)*(1.-smoothstep(.62,1.,l));
  if(kind>1.5)fade=smoothstep(0.,.05,l)*(1.-smoothstep(.80,.96,l));
  if(kind>.5&&kind<1.5)fade*=.45+.55*sin(t*(1.+s.z*2.)+s.w*50.);
  c=vec4(mix(a,b,s.z),clamp(fade,0.,1.)*power);
  r=t*(.8+s.y*1.6)+s.w*6.28;
  gl_Position=vec4(p*2.-1.,0.,1.);gl_PointSize=big*px*(kind<1.5?2.6:1.);
}`

const POINT = `precision highp float;varying vec4 c;varying float r;uniform float kind;
void main(){
  vec2 q=gl_PointCoord*2.-1.;float e;
  if(kind<1.5){float d=length(q);e=smoothstep(.36,.16,d)+pow(max(0.,1.-d),2.4)*.42;}
  else{float x=cos(r),y=sin(r);q=mat2(x,-y,y,x)*q;q.y/=.28+.5*abs(sin(r*1.3));q.x+=q.y*q.y*.25;e=smoothstep(1.,.78,length(q));}
  e=clamp(e,0.,1.)*c.a;gl_FragColor=vec4(c.rgb*e,e);
}`

const KIND = { sand: 0, stage: 1, road: 2 } as const
const FPS = 30

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)

function program(gl: WebGLRenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()
  if (!p) return null
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(type)
    if (!s) return null
    gl.shaderSource(s, src)
    gl.compileShader(s)
    gl.attachShader(p, s)
    gl.deleteShader(s)
  }
  gl.linkProgram(p)
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null
}

/** `frame` is the element that holds the ground picture: the flow map lies exactly on it. */
export function HeroAtmosphere({ song, frame }: { song: SongTheme; frame: React.RefObject<HTMLElement | null> }) {
  const ref = React.useRef<HTMLCanvasElement>(null)
  const air = song.hero.air
  const show = React.useRef<(next: SongTheme["hero"]["air"]) => void>()

  React.useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Without a graphics card this would cost more than it gives: then the picture simply stands still.
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, failIfMajorPerformanceCaveat: true, powerPreference: "low-power" })
    if (!gl) return
    const ground = program(gl, QUAD, GROUND)
    const points = program(gl, POINTS, POINT)
    if (!ground || !points) return

    const phone = window.innerWidth < 768
    const count = phone ? 44 : 100
    const seeds = new Float32Array(count * 4).map(() => Math.random())
    const quad = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const cloud = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, cloud)
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const names = new Map<string, WebGLUniformLocation | null>()
    const at = (p: WebGLProgram, name: string) => {
      const key = (p === ground ? "g." : "p.") + name
      if (!names.has(key)) names.set(key, gl.getUniformLocation(p, name))
      return names.get(key) ?? null
    }

    const map = gl.createTexture()
    let now: SongTheme["hero"]["air"] | null = null
    let wanted = ""
    let ready = false
    let box = [0, 0, 1, 1]
    let scale = 1

    const measure = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const pic = frame.current
      if (!w || !h || !pic) return
      scale = Math.min(1, (phone ? 480 : 960) / w)
      canvas.width = Math.round(w * scale)
      canvas.height = Math.round(h * scale)
      gl.viewport(0, 0, canvas.width, canvas.height)
      const left = pic.offsetLeft
      const top = pic.offsetTop
      box = [-left / pic.offsetWidth, -top / pic.offsetHeight, w / pic.offsetWidth, h / pic.offsetHeight]
    }

    show.current = (next) => {
      const img = new Image()
      wanted = next.flow
      img.onload = () => {
        if (wanted !== next.flow) return // another song was chosen meanwhile
        gl.bindTexture(gl.TEXTURE_2D, map)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
        for (const [k, v] of [
          [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
          [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
          [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
          [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        ]) gl.texParameteri(gl.TEXTURE_2D, k, v)
        now = next
        ready = true
      }
      ready = false
      img.src = next.flow
    }

    let id = 0
    let last = 0
    let time = Math.random() * 40
    let push = 0.6
    const root = document.documentElement

    const draw = (ms: number) => {
      id = requestAnimationFrame(draw)
      const dt = ms - last
      if (dt < 1000 / FPS - 4) return
      last = ms
      // The song carries it: calm on its own, livelier while music plays.
      push += ((root.classList.contains("zae-playing") ? 1 : 0.6) - push) * 0.05
      time += (Math.min(dt, 80) / 1000) * push * 1.4
      gl.clear(gl.COLOR_BUFFER_BIT)
      if (!ready || !now || root.classList.contains("zae-intro")) return
      const kind = KIND[now.kind]

      gl.useProgram(ground)
      gl.bindBuffer(gl.ARRAY_BUFFER, quad)
      const p = gl.getAttribLocation(ground, "p")
      gl.enableVertexAttribArray(p)
      gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
      gl.uniform4f(at(ground, "frame"), box[0], box[1], box[2], box[3])
      gl.uniform1f(at(ground, "t"), time)
      gl.uniform1f(at(ground, "kind"), kind)
      gl.uniform1f(at(ground, "power"), now.ground[2])
      gl.uniform1f(at(ground, "horizon"), now.horizon)
      gl.uniform3fv(at(ground, "a"), rgb(now.ground[0]))
      gl.uniform3fv(at(ground, "b"), rgb(now.ground[1]))
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      gl.useProgram(points)
      gl.bindBuffer(gl.ARRAY_BUFFER, cloud)
      const s = gl.getAttribLocation(points, "s")
      gl.enableVertexAttribArray(s)
      gl.vertexAttribPointer(s, 4, gl.FLOAT, false, 0, 0)
      gl.uniform1f(at(points, "t"), time)
      gl.uniform1f(at(points, "kind"), kind)
      gl.uniform1f(at(points, "px"), scale * (phone ? 0.85 : 1.15))
      gl.uniform1f(at(points, "power"), now.dust[2])
      gl.uniform3fv(at(points, "a"), rgb(now.dust[0]))
      gl.uniform3fv(at(points, "b"), rgb(now.dust[1]))
      gl.drawArrays(gl.POINTS, 0, Math.round(count * now.amount))
    }

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id)
      if (e.isIntersecting) id = requestAnimationFrame(draw)
    })
    io.observe(canvas)
    const ro = new ResizeObserver(measure)
    ro.observe(canvas)
    measure()
    const lost = (e: Event) => {
      e.preventDefault()
      cancelAnimationFrame(id)
      io.disconnect()
    }
    canvas.addEventListener("webglcontextlost", lost)

    return () => {
      show.current = undefined
      cancelAnimationFrame(id)
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener("webglcontextlost", lost)
      gl.deleteTexture(map)
      gl.deleteBuffer(quad)
      gl.deleteBuffer(cloud)
      gl.deleteProgram(ground)
      gl.deleteProgram(points)
    }
  }, [frame])

  React.useEffect(() => show.current?.(air), [air])

  return <canvas ref={ref} className="zp-air" aria-hidden="true" />
}
