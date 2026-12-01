import { next, rewrite } from '@vercel/functions'

/*
 * Password lock for the Deputy case study (Vercel Routing Middleware).
 * Everything else is public. The /work/deputy page and images, and its code in /cs/*,
 * are only served once the visitor has entered PORTFOLIO_PASSWORD (set in Vercel → Settings → Environment Variables).
 */
export const config = { matcher: ['/work/deputy', '/work/deputy/:path*', '/cs/:path*', '/unlock'] }

const COOKIE = 'pw_cases'
const MONTH = 60 * 60 * 24 * 30

async function token(password: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`portfolio-cases:${password.trim().toLowerCase()}`))
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('')
}

function cookieValue(req: Request) {
  const raw = req.headers.get('cookie') ?? ''
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=')
    if (k === COOKIE) return v.join('=')
  }
  return ''
}

const safePath = (p: unknown) => {
  const path = typeof p === 'string' ? p.replace(/\/+$/, '') : ''
  return path === '/work/deputy' ? path : '/'
}
const isFile = (path: string) => /\.[a-z0-9]+$/i.test(path)

export default async function middleware(req: Request) {
  const url = new URL(req.url)
  const password = process.env.PORTFOLIO_PASSWORD ?? ''
  const want = password ? await token(password) : 'locked'

  if (url.pathname === '/unlock') {
    const noStore = { 'Cache-Control': 'no-store' }
    // GET /unlock?check: is this browser sending the unlock cookie back? (Catches browsers that block cookies.)
    if (req.method === 'GET' && url.searchParams.has('check')) {
      return Response.json({ unlocked: !!password && cookieValue(req) === want }, { headers: noStore })
    }
    if (req.method !== 'POST') return Response.redirect(new URL('/', url), 303)
    const form = await req.formData()
    const to = safePath(form.get('next'))
    const ok = !!password && (await token(String(form.get('password') ?? ''))) === want
    const cookie = `${COOKIE}=${want}; Path=/; Max-Age=${MONTH}; HttpOnly; Secure; SameSite=Lax`
    // The lock screen submits with JavaScript and asks for JSON, so it can show errors in place.
    if ((req.headers.get('accept') ?? '').includes('application/json')) {
      const headers = new Headers(noStore)
      if (ok) headers.append('Set-Cookie', cookie)
      return Response.json({ ok }, { status: ok ? 200 : 401, headers })
    }
    // Without JavaScript: a plain form post and redirect.
    const headers = new Headers({ Location: ok ? to : `${to}?wrong=1`, ...noStore })
    if (ok) headers.append('Set-Cookie', cookie)
    return new Response(null, { status: 303, headers })
  }

  if (password && cookieValue(req) === want) {
    // A case study address (no file extension) is a page of the single-page app
    if (url.pathname.startsWith('/work/') && !isFile(url.pathname)) return rewrite(new URL('/index.html', url))
    return next({ headers: { 'Cache-Control': 'private, no-store' } })
  }

  if (isFile(url.pathname)) return new Response('Locked', { status: 401, headers: { 'Cache-Control': 'no-store' } })
  // A locked case study page: serve the app, which shows the password screen in the visitor's chosen look.
  return rewrite(new URL('/index.html', url), { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } })
}
