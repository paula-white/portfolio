import { useEffect, useRef } from 'react'

/**
 * Woodland camo in the palette's own colours: big base patches, then smaller
 * layers on top, kept close in tone so the words always read. Each patch is two
 * or three wobbly lobes, blurred then cut back to a hard edge so they melt
 * together. The layout is fixed by the day, so it stays put while you browse.
 */

function rgb(hex: string): [number, number, number] {
  const v = parseInt(hex.replace('#', ''), 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}
function blend(a: string, b: string, t: number): [number, number, number] {
  const x = rgb(a), y = rgb(b)
  return [0, 1, 2].map((i) => Math.round(x[i] + (y[i] - x[i]) * t)) as [number, number, number]
}
function lumDiff(a: string, b: string) {
  const l = (h: string) => { const [r, g, bl] = rgb(h); return (0.299 * r + 0.587 * g + 0.114 * bl) / 255 }
  return Math.abs(l(a) - l(b))
}
function isNearBlack(hex: string) {
  const lin = (c: number) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4) }
  const [r, g, b] = rgb(hex)
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b) < 0.02
}

/** SplitMix64-style repeatable random, so a day's pattern never shifts. */
function seeded(seed: number) {
  let s = BigInt(seed)
  const M = (1n << 64n) - 1n
  return (lo: number, hi: number) => {
    s = (s + 0x9E3779B97F4A7C15n) & M
    let z = s
    z = ((z ^ (z >> 30n)) * 0xBF58476D1CE4E5B9n) & M
    z = ((z ^ (z >> 27n)) * 0x94D049BB133111EBn) & M
    z = z ^ (z >> 31n)
    return lo + (hi - lo) * (Number(z >> 11n) / 2 ** 53)
  }
}

function lobe(ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number, angle: number, rnd: (a: number, b: number) => number) {
  const n = 7
  const pts = Array.from({ length: n }, (_, i) => {
    const around = (i / n) * Math.PI * 2
    const reach = rnd(0.82, 1.08)
    const x = (Math.cos(around) * w) / 2 * reach
    const y = (Math.sin(around) * h) / 2 * reach
    return [cx + x * Math.cos(angle) - y * Math.sin(angle), cy + x * Math.sin(angle) + y * Math.cos(angle)]
  })
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const start = mid(pts[n - 1], pts[0])
  ctx.moveTo(start[0], start[1])
  for (let i = 0; i < n; i++) {
    const m = mid(pts[i], pts[(i + 1) % n])
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1])
  }
  ctx.closePath()
}

/** The three patch colours on top of the base, shared by the still and the moving camo. */
function camoColours(base: string, accent: string, text: string): [number, number, number][] {
  // A deeper shade of the base, a lighter tint of it, then accent patches on top. Near-black bases step towards the accent instead.
  const deep = isNearBlack(base) ? blend(base, accent, 0.09) : blend(base, '#000000', 0.165)
  return [
    deep,
    blend(base, '#FFFFFF', 0.225),
    // If the accent is too close to the text colour (a dark accent under dark text), use a pale tint instead.
    lumDiff(accent, text) > 0.25 ? blend(base, accent, 0.64) : blend(base, '#FFFFFF', 0.41),
  ]
}

export default function Camo({ base, accent, text, live = false }: { base: string; accent: string; text: string; live?: boolean }) {
  if (live && supportsLive()) return <CamoLive base={base} accent={accent} text={text} />
  return <CamoStill base={base} accent={accent} text={text} />
}

function CamoStill({ base, accent, text }: { base: string; accent: string; text: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const draw = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      const d = Math.min(2, window.devicePixelRatio || 1)
      el.width = Math.round(w * d); el.height = Math.round(h * d)
      const ctx = el.getContext('2d')!
      ctx.setTransform(d, 0, 0, d, 0, 0)
      ctx.fillStyle = base
      ctx.fillRect(0, 0, w, h)

      const [c1, c2, c3] = camoColours(base, accent, text)
      const layers: [[number, number, number], number, [number, number]][] = [
        [c1, 14, [110, 190]],
        [c2, 16, [90, 160]],
        [c3, 12, [60, 120]],
      ]

      // Bigger screens get bigger patches, not just more of them.
      const scale = Math.max(1, Math.min(2, w / 700))
      const area = (w * h) / (390 * 844) / (scale * scale)
      const day = Math.floor(Date.now() / 86400000)
      const rnd = seeded(day * 2654435761 + 7)

      const off = document.createElement('canvas')
      off.width = el.width; off.height = el.height
      const o = off.getContext('2d', { willReadFrequently: true })!
      for (const [colour, count, [lo, hi]] of layers) {
        o.setTransform(1, 0, 0, 1, 0, 0)
        o.clearRect(0, 0, off.width, off.height)
        o.setTransform(d, 0, 0, d, 0, 0)
        o.filter = `blur(${Math.max(10, lo * scale * 0.14) * d}px)`
        o.fillStyle = '#000'
        o.beginPath()
        for (let k = 0; k < Math.max(1, Math.round(count * area)); k++) {
          const x = rnd(-40, w + 40), y = rnd(-40, h + 40)
          const width = rnd(lo, hi) * scale
          const angle = rnd(-0.7, 0.7)
          const lobes = Math.floor(rnd(2, 3.99))
          for (let l = 0; l < lobes; l++) {
            const off2 = l * width * 0.45
            lobe(o, x + off2 * Math.cos(angle), y + off2 * Math.sin(angle) + rnd(-width * 0.2, width * 0.2), width * rnd(0.6, 1), width * rnd(0.4, 0.65), angle + rnd(-0.6, 0.6), rnd)
          }
        }
        o.fill()
        o.filter = 'none'
        // Cut the blur back to a hard edge, in this layer's colour.
        const img = o.getImageData(0, 0, off.width, off.height), px = img.data
        for (let i = 0; i < px.length; i += 4) {
          if (px[i + 3] >= 128) { px[i] = colour[0]; px[i + 1] = colour[1]; px[i + 2] = colour[2]; px[i + 3] = 255 } else px[i + 3] = 0
        }
        o.putImageData(img, 0, 0)
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.drawImage(off, 0, 0)
        ctx.setTransform(d, 0, 0, d, 0, 0)
      }
    }
    let t = 0
    const ro = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(draw, 120) })
    ro.observe(el)
    draw()
    return () => { ro.disconnect(); clearTimeout(t) }
  }, [base, accent, text])

  return <canvas ref={ref} className="camo-canvas" aria-hidden="true" />
}

/* ---------- Moving camo ----------
 * The same three layers, drawn on the graphics card from slow, smooth noise and cut to a hard edge,
 * so the patches keep the print's shape and colours while they morph and drift. The cursor pushes them aside.
 * Still for anyone who prefers reduced motion; falls back to the still camo without WebGL2.
 */
function supportsLive() {
  try { return typeof window !== 'undefined' && !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

const VERT = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
uniform vec2 res; uniform float t; uniform float scale; uniform vec2 mouse; uniform float push;
uniform vec3 base, c1, c2, c3;
out vec4 o;
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0); const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1.0 - g; vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx; vec3 x2 = x0 - i2 + 2.0 * C.xxx; vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0 / 7.0; vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z); vec4 x_ = floor(j * ns.z); vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy; vec4 y = y_ * ns.x + ns.yyyy; vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy); vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0; vec4 s1 = floor(b1) * 2.0 + 1.0; vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x); vec3 p1 = vec3(a0.zw, h.y); vec3 p2 = vec3(a1.xy, h.z); vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0); m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
// One camo layer: a big smooth shape with a little wobble on its edge, cut at a threshold.
float layer(vec2 px, float size, float seed, float thr) {
  vec2 q = px / (size * scale) + vec2(seed * 7.13, seed * 3.71);
  q += vec2(t * 0.07, -t * 0.03);
  float f = snoise(vec3(q, t * 0.09 + seed)) * 0.72 + snoise(vec3(q * 2.6, t * 0.13 - seed)) * 0.28;
  float w = fwidth(f);
  return smoothstep(thr - w, thr + w, f);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  // The cursor pushes the print aside
  vec2 d = px - mouse; float r = 260.0 * scale;
  px -= normalize(d + 0.0001) * push * 90.0 * scale * exp(-dot(d, d) / (r * r));
  vec3 col = base;
  col = mix(col, c1, layer(px, 420.0, 1.0, -0.02));
  col = mix(col, c2, layer(px, 340.0, 2.0, 0.12));
  col = mix(col, c3, layer(px, 230.0, 3.0, 0.36));
  o = vec4(col, 1.0);
}`

function CamoLive({ base, accent, text }: { base: string; accent: string; text: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const gl = el.getContext('webgl2', { antialias: false, premultipliedAlpha: false })
    if (!gl) return
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const u = (n: string) => gl.getUniformLocation(prog, n)
    const v3 = (c: [number, number, number]) => c.map((x) => x / 255) as [number, number, number]
    const [c1, c2, c3] = camoColours(base, accent, text)
    gl.uniform3f(u('base'), ...v3(rgb(base))); gl.uniform3f(u('c1'), ...v3(c1)); gl.uniform3f(u('c2'), ...v3(c2)); gl.uniform3f(u('c3'), ...v3(c3))

    let dpr = 1, w = 0, h = 0
    const size = () => {
      w = el.clientWidth; h = el.clientHeight
      dpr = Math.min(1.5, window.devicePixelRatio || 1)
      el.width = Math.round(w * dpr); el.height = Math.round(h * dpr)
      gl.viewport(0, 0, el.width, el.height)
      gl.uniform2f(u('res'), el.width, el.height)
      gl.uniform1f(u('scale'), Math.max(1, Math.min(2, w / 700)) * dpr)
    }
    size()
    const ro = new ResizeObserver(size); ro.observe(el)

    // The cursor, eased, so the print flows rather than snaps
    const m = { x: -9999, y: -9999, tx: -9999, ty: -9999, p: 0, tp: 0 }
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      m.tx = (e.clientX - b.left) * dpr; m.ty = (e.clientY - b.top) * dpr
      m.tp = e.clientY >= b.top && e.clientY <= b.bottom ? 1 : 0
      if (m.x < -9000) { m.x = m.tx; m.y = m.ty }
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // A fixed start for the day, so the print begins in the same place while you browse
    let t = (Math.floor(Date.now() / 86400000) % 97) * 10
    let raf = 0, last = performance.now(), visible = true
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      if (!still) t += dt
      m.x += (m.tx - m.x) * 0.08; m.y += (m.ty - m.y) * 0.08; m.p += (m.tp - m.p) * 0.05
      gl.uniform1f(u('t'), t); gl.uniform2f(u('mouse'), m.x, m.y); gl.uniform1f(u('push'), still ? 0 : m.p)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      raf = visible && !still ? requestAnimationFrame(frame) : 0
    }
    // Only run while on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
    })
    io.observe(el)
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', onMove) }
  }, [base, accent, text])

  return <canvas ref={ref} className="camo-canvas" aria-hidden="true" />
}
