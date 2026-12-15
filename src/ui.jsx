import { useEffect, useRef, useState } from 'react'
import { useStore, go } from './store.jsx'
import { CONTACT_COST } from './data.js'
import { Art, MoonPhase, useScroll, fa, burst } from './fx.jsx'

const P = {
  coin: 'M14.6 9.3c-.6-.8-1.6-1.3-2.6-1.3-1.7 0-2.8.9-2.8 2.1 0 3 5.6 1.4 5.6 4.5 0 1.3-1.2 2.2-2.8 2.2-1.1 0-2.1-.5-2.8-1.3M12 6v2M12 16v2',
  brush: 'M18.4 2.6a2 2 0 0 1 3 3L11 16l-4 1 1-4zM6.5 18C6.5 20 5 21 2.5 21c1.5-.7 1.2-2.8 2-3.6',
  trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .6 3.5 2.2 3.5 5.2',
  lock: 'M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM8 11V8a4 4 0 0 1 8 0v3',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
  star: 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.4 6.4 20.4l1.1-6.3L3 9.7l6.2-.9z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  mail: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 7l9 6 9-6',
  menu: 'M4 8h16M4 16h10',
  close: 'M6 6l12 12M18 6L6 18',
  play: 'M8 5v14l11-7z', pause: 'M8 5v14M16 5v14',
  vol: 'M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7', mute: 'M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6',
  arrow: 'M19 12H5M11 6l-6 6 6 6', arrowR: 'M5 12h14M13 6l6 6-6 6', plus: 'M12 5v14M5 12h14', check: 'M5 12l5 5 9-10', send: 'M7 17L17 7M8 7h9v9',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', music: 'M9 18V6l11-2v12M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z',
  quote: 'M7 8H5a2 2 0 0 0-2 2v4h5v-4H5M17 8h-2a2 2 0 0 0-2 2v4h5v-4h-3', image: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 17l5-5 4 4 3-3 6 6M9 9.5h.01',
  leaf: 'M5 19c0-8 5-13 15-14 0 10-5 15-13 15M5 19c2-4 5-7 9-9',
  down: 'M12 5v14M6 13l6 6 6-6',
}
export const Icon = ({ n, fill, className = '' }) => <svg className={'ic' + (fill ? ' fill' : '') + ' ' + className} viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]} /></svg>

/* دکمه با غلتیدن متن و جاروی رنگ */
export function Btn({ href, onClick, type, kind = '', sm, disabled, children }) {
  const c = 'btn ' + kind + (sm ? ' sm' : '')
  const inner = <span className="bt"><span>{children}</span><span aria-hidden="true">{children}</span></span>
  return href ? <a className={c} href={href} onClick={onClick}>{inner}</a> : <button className={c} type={type || 'button'} onClick={onClick} disabled={disabled}>{inner}</button>
}

export const LINKS = [['/', 'خانه', 'آغاز مسیر'], ['/artists', 'هنرمندان', 'پروفایل‌ها را ببین'], ['/challenges', 'چالش‌ها', 'دو اثر، یک جایزه'], ['/challenges/mine', 'چالش‌های من', 'درخواست‌ها و رقابت‌ها'], ['/wallet', 'کیف توکن', 'اعتبار و بسته‌ها'], ['/terms', 'قوانین', 'قواعد بازی']]

export function Navbar({ route }) {
  const { user, tokens } = useStore(); const [open, setOpen] = useState(false)
  const { y, p, dir } = useScroll(); const home = route === '/'
  const [bump, setBump] = useState(false); const prev = useRef(tokens)
  useEffect(() => { if (prev.current !== tokens) { setBump(true); const t = setTimeout(() => setBump(false), 700); prev.current = tokens; return () => clearTimeout(t) } }, [tokens])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = e => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = '' } }, [open])
  useEffect(() => { setOpen(false) }, [route])
  const cls = 'nav' + ((open || (home && y < 60)) ? ' over' : ' solid') + (dir > 0 && y > 320 && !open ? ' hide' : '')
  return <>
    <header className={cls}>
      <a className="brand" href="#/"><img src="/logo.png" alt="" /><b>Artemoon</b><span className="issue">شمارهٔ {fa(1)}</span></a>
      <nav className="nav-links" aria-label="اصلی">
        {[LINKS[1], LINKS[2], LINKS[4]].map(([pth, t]) => <a key={pth} href={'#' + pth} className={route === pth ? 'on' : ''}>{t}</a>)}
      </nav>
      <div className="nav-actions">
        <a href="#/wallet" className={'chip' + (bump ? ' bump' : '')} title="کیف توکن"><Icon n="coin" /><b>{fa(tokens)}</b></a>
        {user ? <a href="#/profile" className="me" title="پروفایل من">{user.name?.[0] || 'ه'}</a> : <Btn sm kind="lime" href="#/signup">ورود / ثبت‌نام</Btn>}
        <button className="burger" aria-label={open ? 'بستن منو' : 'باز کردن منو'} aria-expanded={open} onClick={() => setOpen(!open)}><MoonPhase p={p} /><Icon n={open ? 'close' : 'menu'} /></button>
      </div>
    </header>
    <div className={'menu' + (open ? ' open' : '')} aria-hidden={!open}>
      <ul>{LINKS.map(([pth, t, d], i) => <li key={pth} style={{ '--i': i }}><a tabIndex={open ? 0 : -1} href={'#' + pth} onClick={() => setOpen(false)} className={route === pth ? 'on' : ''}><span>{t}</span><small>{d}</small></a></li>)}</ul>
      <div className="menu-side"><p>آرتمون</p><span>تبدیل هنر به صنعت</span>
        <a tabIndex={open ? 0 : -1} href="#/signup" onClick={() => setOpen(false)}>ساخت پروفایل هنری</a></div>
    </div>
  </>
}

export function Footer() {
  const word = 'Artemoon'.split('')
  return <footer className="footer">
    <div className="foot-top">
      <div className="foot-blurb"><img src="/logo.png" alt="" /><p>آرتمون؛ شبکه حرفه‌ای هنرمندان برای دیده‌شدن، همکاری و ارتباط.</p></div>
      <div><h4>دسترسی سریع</h4>{LINKS.map(([p, t]) => <a key={p} href={'#' + p}>{t}</a>)}</div>
      <div><h4>هنرمندان</h4><a href="#/signup">ساخت پروفایل هنری</a><a href="#/artists">لیست هنرمندان</a><a href="#/challenges">چالش‌های فعال</a></div>
    </div>
    <div className="wave" aria-label="Artemoon">{word.map((c, i) => <span key={i} style={{ '--i': i }}>{c}</span>)}</div>
    <small>© {fa(1405)} Artemoon، همه حقوق محفوظ است.</small>
  </footer>
}

export function Avatar({ a, size = '' }) {
  return <div className={'avatar ' + size}><Art seed={'av' + (a.id || a.name)} still /><b>{a.name[0]}</b></div>
}

export function ArtistCard({ a, big }) {
  return (
    <article className={'acard' + (big ? ' big' : '')} onClick={() => go('/artist/' + a.id)} data-cursor="مشاهده">
      <div className="acard-art"><Art seed={a.id} />{a.promoted && <span className="badge"><Icon n="star" fill /> برجسته</span>}</div>
      <div className="acard-info"><h3>{a.name}</h3><p>{a.cat}</p></div>
      <div className="acard-meta"><span>{a.city}</span><span>{a.level}</span><span><Icon n="star" fill /> {fa(a.rating)}</span></div>
    </article>
  )
}

/* پنجره‌ی اطلاعات تماس: قفلِ تار که با توکن باز می‌شود */
const SCR = '0123456789@abcdefg'
function Scramble({ text }) {
  const [t, setT] = useState(text.replace(/\S/g, '•'))
  useEffect(() => {
    let f = 0
    const id = setInterval(() => { f++; setT(text.split('').map((c, i) => (c === ' ' || i < f / 1.4) ? c : SCR[Math.floor(Math.random() * SCR.length)]).join('')); if (f > text.length * 1.4 + 2) { clearInterval(id); setT(text) } }, 38)
    return () => clearInterval(id)
  }, [text])
  return <span dir="ltr">{t}</span>
}
export function ContactBox({ a }) {
  const { user, tokens, unlocked, unlock } = useStore(); const [confirm, setConfirm] = useState(false)
  if (unlocked.includes(a.id)) return <aside className="contact open"><h4>اطلاعات تماس</h4><p><Icon n="phone" /> <Scramble text={a.phone} /></p><p><Icon n="mail" /> <Scramble text={a.email} /></p><small>ارتباط باز شد؛ همین حالا پیام بدهید.</small></aside>
  const click = () => { if (!user) return go('/signup'); if (tokens < CONTACT_COST) return go('/wallet'); setConfirm(true) }
  return (
    <aside className="contact">
      <h4>اطلاعات تماس</h4>
      <div className="veil"><p><Icon n="phone" /> <span dir="ltr">۰۹۱۲ ••• ••••</span></p><p><Icon n="mail" /> <span dir="ltr">••••@••••.ir</span></p><i className="lockbadge"><Icon n="lock" /></i></div>
      <Btn kind="lime" onClick={click}>راه‌های ارتباطی؛ {fa(CONTACT_COST)} توکن</Btn>
      {!user && <small>برای مشاهده باید ثبت‌نام کنید و توکن بخرید.</small>}
      {confirm && <div className="modal" onClick={() => setConfirm(false)}><div className="sheet" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <h3>تأیید نمایش اطلاعات تماس</h3>
        <p>{fa(CONTACT_COST)} توکن از موجودی شما ({fa(tokens)}) کسر می‌شود.</p>
        <div className="row"><Btn kind="lime" onClick={e => { const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 'coin', 18); unlock(a.id, CONTACT_COST); setConfirm(false) }}>تأیید و پرداخت</Btn><Btn kind="ghost" onClick={() => setConfirm(false)}>انصراف</Btn></div>
      </div></div>}
    </aside>
  )
}
