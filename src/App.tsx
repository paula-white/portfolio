import { lazy, Suspense, useEffect, type ComponentType, type ReactElement } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ThemeProvider } from './theme'
import StoreHeader from './store/StoreHeader'
import StoreFooter from './store/StoreFooter'
import StoreHome from './store/StoreHome'
import ProductPage from './store/ProductPage'
import HatPage from './store/HatPage'
import IssuePage from './store/IssuePage'
import './store/store.css'

/*
 * The Deputy case study is password protected on the server, so its code lives in a separate file under /cs/.
 * If it can't load (no password yet), show the password screen instead.
 */
function locked<T extends ComponentType>(load: () => Promise<{ default: T }>) {
  // Locked: the server refuses the case study's code, so show the password screen instead.
  return lazy(() => load().catch(() => ({ default: Lock as unknown as T })))
}
const Deputy = locked(() => import('./pages/Deputy'))
const EdApp = lazy(() => import('./pages/EdApp'))
const ScTraining = lazy(() => import('./pages/ScTraining'))
const DigitalResonance = lazy(() => import('./pages/DigitalResonance'))
import ComingSoon from './pages/ComingSoon'
import Lock from './pages/Lock'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const preview = (el: ReactElement) => (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('locked') ? <Lock /> : el)

export default function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <div className="page sx">
        <StoreHeader />
        <main>
          <Suspense fallback={<div className="cs-loading" />}>
          <Routes>
            <Route path="/" element={<StoreHome />} />
            <Route path="/work/deputy" element={preview(<Deputy />)} />
            <Route path="/work/digital-resonance" element={preview(<DigitalResonance />)} />
            <Route path="/work/sc-training" element={preview(<ScTraining />)} />
            <Route path="/hats/:slug" element={<HatPage />} />
            <Route path="/work/edapp" element={<ProductPage slug="edapp" />} />
            <Route path="/journal/edapp" element={<IssuePage slug="edapp" />} />
            <Route path="*" element={<ComingSoon title="Lost the thread" line="This page doesn’t exist." />} />
          </Routes>
          </Suspense>
        </main>
        <StoreFooter />
      </div>
    </ThemeProvider>
  )
}
