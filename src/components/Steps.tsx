import { useEffect, useState, type ReactNode } from 'react'

/*
 * How I work, in four steps: big numbers on one side, a picture of each step on the other.
 * Click a number (or use the arrow keys) to switch; it also moves on by itself until you choose one.
 * The pictures are drawn in the visitor's palette, so they remix with the site.
 */
const STEPS: [string, string][] = [
  ['Research', 'I start with people. I talk to customers until I understand what they actually need, not just what they ask for.'],
  ['Design', 'Nothing is accidental. Every detail is considered, every decision intentional.'],
  ['Build', 'I prototype fast, put it in front of real people, and iterate until it works.'],
  ['Ship', 'Then I ship it and watch the numbers. If the data says it isn’t working, I go again.'],
]

/* Research: many voices, one clear need */
const Research = () => (
  <svg viewBox="0 0 400 300" className="sv">
    {[[34, 40, -6], [228, 26, 5], [60, 168, 4], [250, 182, -4], [150, 92, -2]].map(([x, y, r], i) => (
      <g key={i} className="sv-pop" style={{ animationDelay: `${i * 0.08}s` }} transform={`rotate(${r} ${x + 60} ${y + 40})`}>
        <rect x={x} y={y} width={i === 4 ? 116 : 104} height={i === 4 ? 92 : 78} rx="10" className={i === 4 ? 'sv-a' : 'sv-card'} />
        {[0, 1, 2].map((l) => <rect key={l} x={x + 14} y={y + 18 + l * 16} width={(i === 4 ? 84 : 72) - l * 16} height="6" rx="3" className={i === 4 ? 'sv-on-a' : 'sv-line'} />)}
      </g>
    ))}
    <path d="M206 134 q 0 -40 -40 -60" className="sv-stroke sv-draw" />
  </svg>
)

/* Design: a grid, a specimen, every line placed on purpose */
const Design = () => (
  <svg viewBox="0 0 400 300" className="sv">
    {Array.from({ length: 7 }, (_, i) => <line key={`v${i}`} x1={40 + i * 53.3} y1="24" x2={40 + i * 53.3} y2="276" className="sv-guide" />)}
    {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1="24" y1={40 + i * 55} x2="376" y2={40 + i * 55} className="sv-guide" />)}
    <text x="40" y="196" className="sv-type sv-pop">Aa</text>
    <rect x="253" y="95" width="106" height="106" rx="53" className="sv-a sv-pop" style={{ animationDelay: '.15s' }} />
    <rect x="40" y="225" width="160" height="6" rx="3" className="sv-line sv-pop" style={{ animationDelay: '.25s' }} />
    <rect x="40" y="240" width="110" height="6" rx="3" className="sv-line sv-pop" style={{ animationDelay: '.3s' }} />
    <path d="M253 216 h106" className="sv-stroke sv-draw" />
    <path d="M253 211 v10 M359 211 v10" className="sv-stroke" />
  </svg>
)

/* Build: a prototype coming together */
const Build = () => (
  <svg viewBox="0 0 400 300" className="sv">
    <rect x="140" y="18" width="120" height="264" rx="22" className="sv-card" />
    <rect x="154" y="44" width="92" height="56" rx="8" className="sv-a sv-pop" />
    {[0, 1, 2].map((i) => <rect key={i} x="154" y={112 + i * 34} width="92" height="24" rx="6" className="sv-line sv-pop" style={{ animationDelay: `${0.1 + i * 0.1}s` }} />)}
    <rect x="154" y="226" width="92" height="36" rx="18" className="sv-dash" />
    <rect x="292" y="190" width="80" height="36" rx="18" className="sv-a sv-fly" />
    <rect x="30" y="70" width="80" height="24" rx="6" className="sv-line sv-fly-l" />
  </svg>
)

/* Ship: launch, watch, go again */
const Ship = () => (
  <svg viewBox="0 0 400 300" className="sv">
    {[0, 1, 2, 3].map((i) => <line key={i} x1="36" y1={60 + i * 60} x2="364" y2={60 + i * 60} className="sv-guide" />)}
    <path d="M36 236 C 90 230, 110 196, 150 200 S 200 236, 236 170 S 300 96, 364 70" className="sv-stroke sv-thick sv-draw" />
    <circle cx="236" cy="170" r="9" className="sv-a sv-pop" style={{ animationDelay: '.6s' }} />
    <line x1="236" y1="60" x2="236" y2="240" className="sv-dash-line" />
    <circle cx="364" cy="70" r="7" className="sv-a sv-pop" style={{ animationDelay: '.9s' }} />
  </svg>
)

const PICTURES: ReactNode[] = [<Research key="r" />, <Design key="d" />, <Build key="b" />, <Ship key="s" />]

export default function Steps() {
  const [on, setOn] = useState(0)
  const [chosen, setChosen] = useState(false)
  const [hover, setHover] = useState(false)

  // Move on by itself until the visitor picks one; pause while hovering
  useEffect(() => {
    if (chosen || hover || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => setOn((n) => (n + 1) % STEPS.length), 4800)
    return () => window.clearTimeout(id)
  }, [on, chosen, hover])

  const pick = (i: number) => { setOn(i); setChosen(true) }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick((on + 1) % STEPS.length) }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick((on + STEPS.length - 1) % STEPS.length) }
  }

  return (
    <div className="hiw" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="hiw-list" role="tablist" aria-label="How I work" onKeyDown={onKey}>
        {STEPS.map(([title, line], i) => (
          <button
            key={title} role="tab" id={`step-${i}`} aria-selected={on === i} aria-controls="step-panel" tabIndex={on === i ? 0 : -1}
            className={`hiw-step ${on === i ? 'is-on' : ''}`} onClick={() => pick(i)}
          >
            <span className="display hiw-no">0{i + 1}</span>
            <span className="hiw-body">
              <span className="display hiw-title">{title}</span>
              <span className="hiw-line">{line}</span>
            </span>
            {on === i && !chosen && <span className="hiw-timer" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div className="hiw-pic" id="step-panel" role="tabpanel" aria-labelledby={`step-${on}`}>
        <div key={on} className="hiw-frame" aria-hidden="true">{PICTURES[on]}</div>
      </div>
    </div>
  )
}
