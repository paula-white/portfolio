import type { ReactNode } from 'react'
import type { Colour } from './Garments'

/* The hats: one per skill, in Paula's words. */
export type Hat = {
  slug: string; name: string; line: string; colour: Colour; badge: ReactNode; front?: string; side?: string
  colourway: string; details: string[]; wornOn: [string, string, string][]; composition: string; care: string; pairs: string
}

export const HATS: Hat[] = [
  {
    slug: 'research', name: 'The Research Cap', colour: 'black', front: '/caps/research-front.webp', side: '/caps/research-side.webp',
    colourway: 'Blue plaid, neon yellow wings',
    details: ['Customer interviews and usability testing', 'Churn and cancellation analysis', 'Competitor and market research', 'Problem framing before anyone opens Figma', 'Findings that change decisions, not just fill decks'],
    wornOn: [
      ['Deputy', '/work/deputy', 'Audited the cancellation reasons of 1,276 accounts, which fed clearer billing transparency.'],
      ['EdApp', '/work/edapp', 'Customer feedback and competitor research shaped the homescreen overhaul.'],
      ['Digital Resonance', '/work/digital-resonance', 'Research showed the real need came earlier in the journey than expected.'],
    ],
    composition: '100% curiosity. Lined with customer conversations.',
    care: 'Wear early. Skipping discovery to save time costs more later.',
    pairs: 'design',
    line: 'Designed to get to the root of the problem, not dress up the symptoms. Uncovers what people need, what’s worth solving and where the real value lies.',
    badge: <g><circle cx="-7" cy="-5" r="21" className="em-ring" /><path d="M8 10 L 26 28" className="em-line" /></g>,
  },
  {
    slug: 'design', name: 'The Design Cap', colour: 'white', front: '/caps/design-front.webp', side: '/caps/design-side.webp',
    colourway: 'Washed black, cream gothic embroidery',
    details: ['Interaction and interface design', 'Design systems, built and merged', 'Brand, web and pitch decks', 'High-fidelity prototypes', 'Details nobody notices until they’re missing'],
    wornOn: [
      ['EdApp', '/work/edapp', 'Designed the learner app end to end, plus the brand, website and investor decks.'],
      ['SC Training', '/work/sc-training', 'Brought two products, with separate design systems, into one platform.'],
      ['Deputy', '/work/deputy', 'Set consistent patterns for feature access across every plan.'],
    ],
    composition: 'Form and function, in equal parts.',
    care: 'Sweat the details. Never ship without a second look.',
    pairs: 'build',
    line: 'Crafted with an eye for detail and an appreciation for aesthetics. Balances form and function without compromising on quality. Good-looking by design, intuitive by nature.',
    badge: <text x="0" y="18" textAnchor="middle" className="em-type">Aa</text>,
  },
  {
    slug: 'build', name: 'The Build Cap', colour: 'charcoal', front: '/caps/build-front.webp', side: '/caps/build-side.webp',
    colourway: 'Grey wash, orange flame stitching',
    details: ['Rapid prototyping with real data', 'Front-end builds for testing ideas early', 'Production code, not just handover files', 'Close partnership with engineering', 'QA until it’s right, not just done'],
    wornOn: [
      ['EdApp', '/work/edapp', 'A front-end-only build let us test with real courseware before any back-end work.'],
      ['Deputy', '/work/deputy', 'Validated complex customer scenarios with engineering ahead of a company-wide launch.'],
      ['Digital Resonance', '/work/digital-resonance', 'Founded and built a live site, solo.'],
    ],
    composition: 'Ideas, reinforced with working code.',
    care: 'Prototype first. Debate later.',
    pairs: 'ship',
    line: 'Made for more than handing over Figma files. From rapid prototyping to pushing production code, turns ideas into working products.',
    badge: <g><rect x="-30" y="2" width="28" height="21" rx="3" className="em-fill" /><rect x="2" y="2" width="28" height="21" rx="3" className="em-fill" /><rect x="-14" y="-23" width="28" height="21" rx="3" className="em-fill" /></g>,
  },
  {
    slug: 'ship', name: 'The Ship Cap', colour: 'ecru', front: '/caps/ship-front.webp', side: '/caps/ship-side.webp',
    colourway: 'Cow print, black mesh trucker',
    details: ['Staged roll-outs and feature flags', 'Launch plans that protect customers', 'Measuring what matters after release', 'Iterating on real feedback', 'Delivery on fixed dates'],
    wornOn: [
      ['Deputy', '/work/deputy', 'Moved 35K+ customers to a new pricing model across the whole product.'],
      ['EdApp', '/work/edapp', 'Six months behind a feature flag with 50+ accounts, then a staged roll-out.'],
      ['SC Training', '/work/sc-training', 'Migrated learners to one platform while keeping their progress.'],
    ],
    composition: 'Momentum, with a measured finish.',
    care: 'Check in after launch. Then check again.',
    pairs: 'research',
    line: 'Built for momentum. Gets products into people’s hands, measures what matters and makes informed improvements. Because shipped doesn’t mean finished.',
    badge: <g><circle r="26" className="em-ring" /><path d="M-10 10 L 10 -10 M-3 -10 H 10 V 3" className="em-line" /></g>,
  },
]

