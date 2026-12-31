import { useEffect, useRef, useState } from 'react'
import { StoreProvider } from './store.jsx'
import { Navbar, Footer, SupportFab } from './ui.jsx'
import { Cursor } from './fx.jsx'
import { Home, Artists, ArtistProfile, Signup, Wallet, Terms, Profile } from './pages.jsx'
import { Challenges, MyChallenges, ChallengeDetail } from './challenges.jsx'
import { Login, Support, Admin } from './admin.jsx'
const useRoute = () => {
  const [h, setH] = useState(location.hash.slice(1) || '/')
  useEffect(() => { const f = () => { setH(location.hash.slice(1) || '/'); window.scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return h
}
export default function App() {
  const r = useRoute()
  const first = useRef(true); const [wipe, setWipe] = useState(0)
  useEffect(() => { if (first.current) { first.current = false; return } setWipe(w => w + 1) }, [r])
  let page = <Home />
  if (r === '/artists') page = <Artists />
  else if (r.startsWith('/artist/')) page = <ArtistProfile id={+r.split('/')[2]} />
  else if (r === '/signup') page = <Signup />
  else if (r === '/wallet') page = <Wallet />
  else if (r === '/challenges') page = <Challenges />
  else if (r === '/challenges/mine') page = <MyChallenges />
  else if (r.startsWith('/challenges/')) page = <ChallengeDetail id={r.split('/')[2]} />
  else if (r === '/terms') page = <Terms />
  else if (r === '/login') page = <Login />
  else if (r === '/support') page = <Support />
  else if (r === '/admin') page = <Admin />
  else if (r === '/profile') page = <Profile />
  return (
    <StoreProvider>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }}>رفتن به محتوا</a>
      <Navbar route={r} />
      <main id="main" tabIndex={-1} key={r}>{page}</main>
      <Footer />
      {wipe > 0 && <div className="curtain" key={wipe} aria-hidden="true"><i /><i /><img src="/logo.png" alt="" /></div>}
      <SupportFab route={r} />
      <Cursor />
    </StoreProvider>
  )
}
