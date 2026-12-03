import { useId, useState, type ReactNode } from 'react'

/*
 * How I work, as a shop shelf: four caps, one per step, each with a stitched badge for the skill.
 * Hover (or tap) a cap for the details, like a store's quick view.
 * Cap colours come from the visitor's palette, so the range changes when they remix the site.
 */
type Tone = 'a' | 'p' | 'mid' | 'light'
const STEPS: { title: string; line: string; tone: Tone; badge: ReactNode }[] = [
  {
    title: 'Research', tone: 'a',
    line: 'I start with people. I talk to customers until I understand what they actually need, not just what they ask for.',
    badge: <g><circle cx="-7" cy="-5" r="21" className="em-ring" /><path d="M8 10 L 26 28" className="em-line" /></g>,
  },
  {
    title: 'Design', tone: 'p',
    line: 'Nothing is accidental. Every detail is considered, every decision intentional.',
    badge: <text x="0" y="18" textAnchor="middle" className="em-type">Aa</text>,
  },
  {
    title: 'Build', tone: 'mid',
    line: 'I prototype fast, put it in front of real people, and iterate until it works.',
    badge: <g><rect x="-30" y="2" width="28" height="21" rx="3" className="em-fill" /><rect x="2" y="2" width="28" height="21" rx="3" className="em-fill" /><rect x="-14" y="-23" width="28" height="21" rx="3" className="em-fill" /></g>,
  },
  {
    title: 'Ship', tone: 'light',
    line: 'Then I ship it and watch the numbers. If the data says it isn’t working, I go again.',
    badge: <g><circle r="26" className="em-ring" /><path d="M-10 10 L 10 -10 M-3 -10 H 10 V 3" className="em-line" /></g>,
  },
]

/* A structured six-panel cap, front on, lit from the top left. */
function Cap({ tone, badge }: { tone: Tone; badge: ReactNode }) {
  const id = useId().replace(/:/g, '')
  const crown = 'M98 212 C 94 132, 116 70, 200 62 C 284 70, 306 132, 302 212 Z'
  const brim = 'M88 202 C 140 220, 260 220, 312 202 C 318 226, 292 256, 200 260 C 108 256, 82 226, 88 202 Z'
  return (
    <svg viewBox="0 0 400 300" className={`cap cap-${tone}`} aria-hidden="true">
      <defs>
        {/* Round shading across the crown, plus a soft light from above */}
        <linearGradient id={`${id}-x`} x1="0" x2="1">
          <stop offset="0" className="cs-edge" /><stop offset=".3" className="cs-base" /><stop offset=".52" className="cs-light" /><stop offset=".78" className="cs-base" /><stop offset="1" className="cs-deep" />
        </linearGradient>
        <linearGradient id={`${id}-y`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="cs-shade" /><stop offset=".35" className="cs-base" /><stop offset="1" className="cs-deep" />
        </linearGradient>
        <linearGradient id={`${id}-bx`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".22" /><stop offset=".5" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        {/* Woven fabric */}
        <filter id={`${id}-weave`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id={`${id}-soft`} x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id={`${id}-raise`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.2" floodColor="#000" floodOpacity=".45" />
        </filter>
        <clipPath id={`${id}-clip`}><path d={crown} /><path d={brim} /></clipPath>
      </defs>

      <ellipse cx="200" cy="272" rx="118" ry="11" fill="#000" opacity=".22" filter={`url(#${id}-soft)`} />

      <path d={crown} fill={`url(#${id}-x)`} />
      <path d={crown} fill={`url(#${id}-y)`} />
      {/* Panel seams with their stitching */}
      <path d="M200 64 C 198 120, 198 170, 200 214" className="cap-seam" />
      <path d="M198 66 C 148 86, 124 140, 124 210" className="cap-seam" />
      <path d="M202 66 C 252 86, 276 140, 276 210" className="cap-seam" />
      <path d="M195 68 C 193 120, 193 170, 195 212 M205 68 C 207 120, 207 170, 205 212" className="cap-topstitch" />
      <circle cx="150" cy="100" r="3.2" className="cap-eyelet" /><circle cx="250" cy="100" r="3.2" className="cap-eyelet" />
      <ellipse cx="200" cy="63" rx="12" ry="5" className="cap-button" />

      <g transform="translate(200 142)" filter={`url(#${id}-raise)`} className="cap-badge">{badge}</g>

      {/* Brim: shadow from the crown, curved surface, rows of stitching */}
      <path d={brim} fill={`url(#${id}-b)`} />
      <path d={brim} fill={`url(#${id}-bx)`} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${94 + i * 3} ${212 + i * 9} C ${142 + i * 2} ${230 + i * 9}, ${258 - i * 2} ${230 + i * 9}, ${306 - i * 3} ${212 + i * 9}`} className="cap-topstitch" />
      ))}
      <path d="M88 202 C 140 220, 260 220, 312 202" className="cap-edge" />

      <rect width="400" height="300" clipPath={`url(#${id}-clip)`} filter={`url(#${id}-weave)`} className="cap-weave" />
    </svg>
  )
}

export default function Steps() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <ul className="shelf" aria-label="How I work">
      {STEPS.map((s, i) => (
        <li key={s.title} className={`shelf-item ${open === i ? 'is-open' : ''}`}>
          <button
            type="button" className="shelf-tile" aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            onMouseEnter={() => setOpen(i)} onMouseLeave={() => setOpen(null)}
          >
            <span className="shelf-no">No. 0{i + 1}</span>
            <span className="shelf-pic"><Cap tone={s.tone} badge={s.badge} /></span>
            <span className="shelf-quick">{s.line}</span>
            <span className="shelf-plus" aria-hidden="true">{open === i ? '–' : '+'}</span>
          </button>
          <span className="shelf-label">
            <span className="shelf-name">{s.title}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
