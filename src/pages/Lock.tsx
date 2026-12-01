import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import BrandPanel from '../components/BrandPanel'

/*
 * Case-study password screen, in the visitor's chosen look (palette, typeface, background).
 * The server keeps the case-study code and images locked; this page only asks for the password.
 * It submits with JavaScript so every outcome gets a clear message in place. Without JavaScript the form still posts normally.
 */
type Status = 'idle' | 'checking' | 'empty' | 'wrong' | 'blocked' | 'error'

const MESSAGES: Record<Exclude<Status, 'idle' | 'checking'>, string> = {
  empty: 'Enter the password to continue.',
  wrong: 'That’s not it. Check the spelling and try again, or ask me for the password.',
  blocked: 'That’s the right password, but your browser blocked the cookie that keeps this page unlocked. Allow cookies for this site, or open it in another browser.',
  error: 'Something went wrong on my end. Try again in a moment, or email me and I’ll send the case study directly.',
}

export default function Lock() {
  const { pathname, search } = useLocation()
  const [status, setStatus] = useState<Status>(new URLSearchParams(search).has('wrong') ? 'wrong' : 'idle')

  useEffect(() => {
    document.documentElement.dataset.locked = '1'
    return () => { delete document.documentElement.dataset.locked }
  }, [])

  async function unlock(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (!String(data.get('password') ?? '').trim()) { setStatus('empty'); form.querySelector('input')?.focus(); return }
    setStatus('checking')
    try {
      const res = await fetch('/unlock', { method: 'POST', body: data, headers: { Accept: 'application/json' }, credentials: 'same-origin' })
      const body = await res.json().catch(() => null)
      if (!body) return setStatus('error')
      if (!body.ok) { setStatus('wrong'); form.querySelector('input')?.select(); return }
      // Right password: confirm the browser kept the unlock cookie before reloading into the case study.
      const check = await fetch('/unlock?check', { cache: 'no-store', credentials: 'same-origin' }).then((r) => r.json()).catch(() => null)
      if (!check?.unlocked) return setStatus('blocked')
      window.location.replace(pathname)
    } catch {
      setStatus('error')
    }
  }

  const message = status === 'idle' || status === 'checking' ? '' : MESSAGES[status]

  return (
    <BrandPanel className="pw-lock" seed={6}>
      <div className="lock-inner">
        <p className="lock-kicker">Case study</p>
        <h1 className="display lock-title">A small barrier to entry.</h1>
        <p className="lock-lead">Not my usual approach to UX, but confidentiality calls. <a className="lock-mail" href="mailto:paula-white@hotmail.com?subject=Portfolio%20password">Get in touch</a> for the password.</p>
        <form className="lock-form" method="post" action="/unlock" onSubmit={unlock} noValidate>
          <input type="hidden" name="next" value={pathname} />
          <label htmlFor="pw" className="lock-sr">Password</label>
          <input
            id="pw" name="password" type="password" placeholder="Password" autoComplete="current-password" autoFocus
            aria-invalid={status === 'wrong' || status === 'empty'} aria-describedby="lock-msg"
            onChange={() => { if (status !== 'checking' && status !== 'idle') setStatus('idle') }}
          />
          <button type="submit" disabled={status === 'checking'} aria-busy={status === 'checking'}>
            {status === 'checking' ? 'Checking…' : 'Unlock →'}
          </button>
        </form>
        <p id="lock-msg" className="lock-wrong" role="alert" aria-live="polite" hidden={!message}>{message}</p>
      </div>
    </BrandPanel>
  )
}
