import { useEffect } from 'react'

/*
 * Scroll reveal for images: each one wipes open from the top while settling out of a slight zoom.
 * Fires once, just before the image is fully on screen; images arriving together stagger by 90ms.
 * Off for reduced motion.
 */
export function useReveal(selector = '.rv') {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let pending = Array.from(document.querySelectorAll<HTMLElement>(selector))
    pending.forEach((el) => el.classList.add('rv-wait'))
    let ticking = false
    const check = () => {
      ticking = false
      const vh = window.innerHeight
      const hits: [number, number, HTMLElement][] = []
      pending = pending.filter((el) => {
        const r = el.getBoundingClientRect()
        if (r.top < vh * 0.9 && r.bottom > 0) { hits.push([r.top, r.left, el]); return false }
        return true
      })
      hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach(([, , el], i) => {
        el.style.setProperty('--rv-d', `${Math.min(i, 4) * 90}ms`)
        el.classList.add('rv-in')
      })
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(check) } }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const timers = [60, 400, 900].map((t) => setTimeout(onScroll, t))
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      timers.forEach(clearTimeout)
    }
  }, [selector])
}
