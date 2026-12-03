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

/** Paint the still camo onto a canvas at the given CSS size and pixel density. */
function paintCamo(el: HTMLCanvasElement, w: number, h: number, d: number, base: string, accent: string, text: string) {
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

function CamoStill({ base, accent, text }: { base: string; accent: string; text: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const draw = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      paintCamo(el, w, h, Math.min(2, window.devicePixelRatio || 1), base, accent, text)
    }
    let t = 0
    const ro = new ResizeObserver(() => { clearTimeout(t); t = window.setTimeout(draw, 120) })
    ro.observe(el)
    draw()
    return () => { ro.disconnect(); clearTimeout(t) }
  }, [base, accent, text])

  return <canvas ref={ref} className="camo-canvas" aria-hidden="true" />
}

/* ---------- Rippling camo ----------
 * The exact still print, painted once, then drawn on the graphics card through a slow, gentle wave,
 * like seeing it through moving water. The cursor sends out a soft ripple.
 * Still for anyone who prefers reduced motion; falls back to the still camo without WebGL2.
 */
function supportsLive() {
  try { return typeof window !== 'undefined' && !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = p * 0.5 + 0.5; uv.y = 1.0 - uv.y; gl_Position = vec4(p, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
in vec2 uv; uniform sampler2D tex; uniform vec2 res; uniform float t; uniform float k; uniform vec2 mouse; uniform float push;
out vec4 o;
void main() {
  vec2 px = uv * res;
  // A slow swell across the whole print
  vec2 off = vec2(
    sin(px.y / (180.0 * k) + t * 0.9) + 0.5 * sin(px.y / (97.0 * k) - t * 0.6 + px.x / (400.0 * k)),
    cos(px.x / (210.0 * k) + t * 0.7) + 0.5 * cos(px.x / (110.0 * k) + t * 0.5 - px.y / (380.0 * k))
  ) * 5.0 * k;
  // A soft ripple rolling out from the cursor
  vec2 d = px - mouse; float r = length(d);
  off += normalize(d + 0.0001) * sin(r / (26.0 * k) - t * 3.2) * 6.0 * k * push * exp(-r / (220.0 * k));
  o = texture(tex, (px + off) / res);
}`

function CamoLive({ base, accent, text }: { base: string; accent: string; text: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const gl = el.getContext('webgl2', { antialias: false })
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

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT)
    const paper = document.createElement('canvas')

    let dpr = 1
    const size = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      dpr = Math.min(2, window.devicePixelRatio || 1)
      el.width = Math.round(w * dpr); el.height = Math.round(h * dpr)
      // Paint the exact still print, then hand it to the graphics card
      paintCamo(paper, w, h, dpr, base, accent, text)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paper)
      gl.viewport(0, 0, el.width, el.height)
      gl.uniform2f(u('res'), el.width, el.height)
      gl.uniform1f(u('k'), dpr)
      draw()
    }

    // The cursor, eased, so the ripple flows rather than snaps
    const m = { x: -9999, y: -9999, tx: -9999, ty: -9999, p: 0, tp: 0 }
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      m.tx = (e.clientX - b.left) * dpr; m.ty = (e.clientY - b.top) * dpr
      m.tp = e.clientY >= b.top && e.clientY <= b.bottom ? 1 : 0
      if (m.x < -9000) { m.x = m.tx; m.y = m.ty }
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let t = 0, raf = 0, last = performance.now(), visible = true
    function draw() {
      gl!.uniform1f(u('t'), t); gl!.uniform2f(u('mouse'), m.x, m.y); gl!.uniform1f(u('push'), still ? 0 : m.p)
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    }
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      t += dt
      m.x += (m.tx - m.x) * 0.1; m.y += (m.ty - m.y) * 0.1; m.p += (m.tp - m.p) * 0.05
      draw()
      raf = visible ? requestAnimationFrame(frame) : 0
    }
    let rt = 0
    const ro = new ResizeObserver(() => { clearTimeout(rt); rt = window.setTimeout(size, 120) })
    ro.observe(el)
    size()
    if (still) return () => { ro.disconnect(); clearTimeout(rt); window.removeEventListener('pointermove', onMove) }
    // Only run while on screen
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
    })
    io.observe(el)
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); clearTimeout(rt); window.removeEventListener('pointermove', onMove) }
  }, [base, accent, text])

  return <canvas ref={ref} className="camo-canvas" aria-hidden="true" />
}
