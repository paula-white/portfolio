import { useId, type ReactNode } from 'react'

/*
 * Product shots, drawn: a structured cap and a flat-lay tee, in black, white, charcoal or ecru.
 * Each carries a stitched badge (caps) or a screen print (tees).
 */
export type Colour = 'black' | 'white' | 'charcoal' | 'ecru'

function Shade({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-x`} x1="0" x2="1">
        <stop offset="0" className="gx-edge" /><stop offset=".3" className="gx-base" /><stop offset=".52" className="gx-light" /><stop offset=".78" className="gx-base" /><stop offset="1" className="gx-deep" />
      </linearGradient>
      <linearGradient id={`${id}-y`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".16" />
      </linearGradient>
      <filter id={`${id}-weave`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      <filter id={`${id}-soft`} x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="9" /></filter>
      <filter id={`${id}-raise`} x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.2" floodColor="#000" floodOpacity=".45" /></filter>
      {/* Screen print: ink that has soaked into the cotton */}
      <filter id={`${id}-ink`} x="-20%" y="-30%" width="140%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="9" result="n" />
        <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.5" result="m" />
        <feComposite in="SourceGraphic" in2="m" operator="in" />
      </filter>
    </>
  )
}

/** A structured six-panel cap, front on, lit from the top left. */
export function Cap({ colour, badge }: { colour: Colour; badge: ReactNode }) {
  const id = useId().replace(/:/g, '')
  const crown = 'M98 212 C 94 132, 116 70, 200 62 C 284 70, 306 132, 302 212 Z'
  const brim = 'M88 202 C 140 220, 260 220, 312 202 C 318 226, 292 256, 200 260 C 108 256, 82 226, 88 202 Z'
  return (
    <svg viewBox="0 0 400 300" className={`gx gx-cap gx-${colour}`} aria-hidden="true">
      <defs>
        <Shade id={id} />
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="gx-shade" /><stop offset=".35" className="gx-base" /><stop offset="1" className="gx-deep" /></linearGradient>
        <linearGradient id={`${id}-bx`} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".22" /><stop offset=".5" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#000" stopOpacity=".28" /></linearGradient>
        <clipPath id={`${id}-clip`}><path d={crown} /><path d={brim} /></clipPath>
      </defs>
      <ellipse cx="200" cy="272" rx="118" ry="11" fill="#000" opacity=".2" filter={`url(#${id}-soft)`} />
      <path d={crown} fill={`url(#${id}-x)`} />
      <path d={crown} fill={`url(#${id}-y)`} />
      <path d="M200 64 C 198 120, 198 170, 200 214 M198 66 C 148 86, 124 140, 124 210 M202 66 C 252 86, 276 140, 276 210" className="gx-seam" />
      <path d="M195 68 C 193 120, 193 170, 195 212 M205 68 C 207 120, 207 170, 205 212" className="gx-stitch" />
      <circle cx="150" cy="100" r="3.2" className="gx-eyelet" /><circle cx="250" cy="100" r="3.2" className="gx-eyelet" />
      <ellipse cx="200" cy="63" rx="12" ry="5" className="gx-button" />
      <g transform="translate(200 142)" filter={`url(#${id}-raise)`}>{badge}</g>
      <path d={brim} fill={`url(#${id}-b)`} />
      <path d={brim} fill={`url(#${id}-bx)`} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${94 + i * 3} ${212 + i * 9} C ${142 + i * 2} ${230 + i * 9}, ${258 - i * 2} ${230 + i * 9}, ${306 - i * 3} ${212 + i * 9}`} className="gx-stitch" />
      ))}
      <path d="M88 202 C 140 220, 260 220, 312 202" className="gx-hem" />
      <rect width="400" height="300" clipPath={`url(#${id}-clip)`} filter={`url(#${id}-weave)`} className="gx-weave" />
    </svg>
  )
}

/** A flat-lay crew-neck tee with a print on the chest. */
export function Tee({ colour, print }: { colour: Colour; print: ReactNode }) {
  const id = useId().replace(/:/g, '')
  const body = 'M150 46 C 170 64, 230 64, 250 46 L 306 64 C 330 84, 350 108, 366 132 L 324 166 L 294 142 L 298 396 C 232 404, 168 404, 102 396 L 106 142 L 76 166 L 34 132 C 50 108, 70 84, 94 64 Z'
  return (
    <svg viewBox="0 0 400 440" className={`gx gx-tee gx-${colour}`} aria-hidden="true">
      <defs>
        <Shade id={id} />
        <clipPath id={`${id}-clip`}><path d={body} /></clipPath>
      </defs>
      <ellipse cx="200" cy="414" rx="140" ry="10" fill="#000" opacity=".16" filter={`url(#${id}-soft)`} />
      <path d={body} fill={`url(#${id}-x)`} />
      <path d={body} fill={`url(#${id}-y)`} />
      {/* Soft folds */}
      <path d="M136 170 C 150 250, 140 330, 146 392 M262 176 C 252 260, 262 330, 256 392" className="gx-fold" />
      {/* Collar rib, shoulder seams, sleeve and hem stitching */}
      <path d="M146 48 C 168 72, 232 72, 254 48" className="gx-rib" />
      <path d="M150 46 C 170 64, 230 64, 250 46" className="gx-seam" />
      <path d="M94 64 L 150 46 M306 64 L 250 46" className="gx-seam" />
      <path d="M40 124 L 82 158 M360 124 L 318 158" className="gx-stitch" />
      <path d="M104 384 C 168 392, 232 392, 296 384" className="gx-stitch" />
      <g transform="translate(200 196)" filter={`url(#${id}-ink)`}>{print}</g>
      <rect width="400" height="440" clipPath={`url(#${id}-clip)`} filter={`url(#${id}-weave)`} className="gx-weave" />
    </svg>
  )
}
