import type { ReactNode } from 'react'
import type { Colour } from './Garments'

/* The hats: one per skill, in Paula's words. */
export const HATS: { slug: string; name: string; line: string; colour: Colour; badge: ReactNode; front?: string; side?: string }[] = [
  {
    slug: 'research', name: 'Research Cap', colour: 'black', front: '/caps/research-front.webp', side: '/caps/research-side.webp',
    line: 'Designed to get to the root of the problem, not dress up the symptoms. Uncovers what people need, what’s worth solving and where the real value lies.',
    badge: <g><circle cx="-7" cy="-5" r="21" className="em-ring" /><path d="M8 10 L 26 28" className="em-line" /></g>,
  },
  {
    slug: 'design', name: 'Design Cap', colour: 'white', front: '/caps/design-front.webp', side: '/caps/design-side.webp',
    line: 'Crafted with an eye for detail and an appreciation for aesthetics. Balances form and function without compromising on quality. Good-looking by design, intuitive by nature.',
    badge: <text x="0" y="18" textAnchor="middle" className="em-type">Aa</text>,
  },
  {
    slug: 'build', name: 'Build Cap', colour: 'charcoal', front: '/caps/build-front.webp', side: '/caps/build-side.webp',
    line: 'Made for more than handing over Figma files. From rapid prototyping to pushing production code, turns ideas into working products.',
    badge: <g><rect x="-30" y="2" width="28" height="21" rx="3" className="em-fill" /><rect x="2" y="2" width="28" height="21" rx="3" className="em-fill" /><rect x="-14" y="-23" width="28" height="21" rx="3" className="em-fill" /></g>,
  },
  {
    slug: 'ship', name: 'Ship Cap', colour: 'ecru', front: '/caps/ship-front.webp', side: '/caps/ship-side.webp',
    line: 'Built for momentum. Gets products into people’s hands, measures what matters and makes informed improvements. Because shipped doesn’t mean finished.',
    badge: <g><circle r="26" className="em-ring" /><path d="M-10 10 L 10 -10 M-3 -10 H 10 V 3" className="em-line" /></g>,
  },
]

