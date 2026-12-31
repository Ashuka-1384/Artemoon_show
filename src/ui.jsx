import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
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
  chat: 'M4 5h16v11H9l-5 4z',
  copy: 'M9 9h10v11H9zM5 15V4h10',
}
export const Icon = ({ n, fill, className = '' }) => <svg className={'ic' + (fill ? ' fill' : '') + ' ' + className} viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]} /></svg>

/* دکمه با غلتیدن متن و جاروی رنگ */
export function Btn({ href, onClick, type, kind = '', sm, disabled, children }) {
  const c = 'btn ' + kind + (sm ? ' sm' : '')
  const inner = <span className="bt"><span>{children}</span><span aria-hidden="true">{children}</span></span>
  return href ? <a className={c} href={href} onClick={onClick}>{inner}</a> : <button className={c} type={type || 'button'} onClick={onClick} disabled={disabled}>{inner}</button>
}

export const LINKS = [
  ['/', 'خانه', 'آغاز مسیر و تیزر آرتمون', '#C9F31D', 'leaf'],
  ['/artists', 'هنرمندان', 'پروفایل‌ها را ببین و ارتباط بگیر', '#FF5A7A', 'users'],
  ['/challenges', 'چالش‌ها', 'دو اثر، یک جایزه؛ رأی بده', '#8E73FF', 'trophy'],
  ['/challenges/mine', 'چالش‌های من', 'درخواست‌ها و رقابت‌های شما', '#37D0C6', 'send'],
  ['/wallet', 'کیف توکن', 'موجودی، بسته‌ها و خرید توکن', '#FFC62B', 'coin'],
  ['/support', 'پشتیبانی', 'گفت‌وگو با تیم آرتمون', '#FF5A7A', 'chat'],
  ['/terms', 'قوانین', 'قواعد بازی؛ کوتاه و روشن', '#C9F31D', 'check'],
]

export function Navbar({ route }) {
  const { user, tokens, staff } = useStore(); const [open, setOpen] = useState(false); const [hov, setHov] = useState(-1)
  const { y, p, dir } = useScroll(); const home = route === '/'
  const [bump, setBump] = useState(false); const prev = useRef(tokens)
  useEffect(() => { if (prev.current !== tokens) { setBump(true); const t = setTimeout(() => setBump(false), 700); prev.current = tokens; return () => clearTimeout(t) } }, [tokens])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = e => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = '' } }, [open])
  useEffect(() => { setOpen(false) }, [route])
  useEffect(() => { if (!open) setHov(-1) }, [open])
  const cls = 'nav' + ((open || (home && y < 60)) ? ' over' : ' solid') + (dir > 0 && y > 320 && !open ? ' hide' : '')
  const shown = hov >= 0 ? hov : -1
  return <>
    <header className={cls}>
      <a className="brand" href="#/"><img src="/logo.png" alt="" /><b>Artemoon</b></a>
      <nav className="nav-links" aria-label="اصلی">
        {[LINKS[1], LINKS[2], LINKS[4]].map(([pth, t]) => <a key={pth} href={'#' + pth} className={route === pth ? 'on' : ''}>{t}</a>)}
      </nav>
      <div className="nav-actions">
        {staff && <a href="#/admin" className="chip">مدیریت</a>}
        <a href="#/wallet" className={'chip' + (bump ? ' bump' : '')} title="کیف توکن"><Icon n="coin" /><b>{fa(tokens)}</b></a>
        {user ? <a href="#/profile" className="me" title="پروفایل من">{user.name?.[0] || 'ه'}</a> : <Btn sm kind="lime" href="#/login">ورود / ثبت‌نام</Btn>}
        <button className="burger" aria-label={open ? 'بستن منو' : 'باز کردن منو'} aria-expanded={open} onClick={() => setOpen(!open)}><MoonPhase p={p} /><Icon n={open ? 'close' : 'menu'} /></button>
      </div>
    </header>
    <div className={'menu' + (open ? ' open' : '')} aria-hidden={!open}>
      <div className="menu-bg" aria-hidden="true"><i /><i /><i /></div>
      <div className="menu-in">
        <nav className="menu-list" aria-label="منوی کامل">
          <ul onMouseLeave={() => setHov(-1)}>{LINKS.map(([pth, t, d, c, ic], i) =>
            <li key={pth} style={{ '--i': i, '--c': c }} className={route === pth ? 'cur' : ''} onMouseEnter={() => setHov(i)} onFocus={() => setHov(i)}>
              <a tabIndex={open ? 0 : -1} href={'#' + pth} onClick={() => setOpen(false)}>
                <span className="mi"><Icon n={ic} /></span>
                <span className="mt"><b>{t}</b><small>{d}</small></span>
                <span className="ma"><Icon n="arrow" /></span>
              </a></li>)}</ul>
          <div className="menu-foot"><span>Artemoon</span><small>تبدیل هنر به صنعت</small></div>
        </nav>
        <aside className="menu-side">
          <div className="menu-prev" aria-hidden="true">
            <div className={'pl base' + (shown < 0 ? ' on' : '')}>
              <div className="ml"><i className="orbit" /><img src="/logo.png" alt="" /></div>
            </div>
            {LINKS.map(([pth, t, d, c], i) => <div key={pth} className={'pl' + (shown === i ? ' on' : '')} style={{ '--c': c }}>
              <Art seed={'menu-' + pth} still /><div className="pcap"><b>{t}</b><small>{d}</small></div></div>)}
          </div>
          <div className="menu-acts">
            <a className="chip" tabIndex={open ? 0 : -1} href="#/wallet" onClick={() => setOpen(false)}><Icon n="coin" /><b>{fa(tokens)}</b><span>توکن</span></a>
            <a className="menu-cta" tabIndex={open ? 0 : -1} href={user ? '#/profile' : '#/signup'} onClick={() => setOpen(false)}>{user ? 'پروفایل من' : 'ساخت پروفایل هنری'}<Icon n="arrow" /></a>
          </div>
        </aside>
      </div>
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
    <small>© ۱۴۰۵ Artemoon، همه حقوق محفوظ است.</small>
  </footer>
}

export function SupportFab({ route }) {
  return ['/support', '/admin'].includes(route) ? null : <a className="fab" href="#/support" aria-label="پشتیبانی"><Icon n="chat" /></a>
}

export function Avatar({ a, size = '' }) {
  return <div className={'avatar ' + size}><Art seed={'av' + (a.id || a.name)} still /><b>{a.name[0]}</b></div>
}

/* کارت هنرمند: همه‌ی اطلاعات داخل خود کارت؛ تمیز و یکدست */
export function ArtistCard({ a, big }) {
  const open = () => go('/artist/' + a.id)
  return (
    <article className={'acard' + (big ? ' big' : '')} onClick={open} onKeyDown={e => e.key === 'Enter' && open()} tabIndex={0} role="link" aria-label={`${a.name}، ${a.cat}`} data-cursor="مشاهده">
      <div className="acard-art">
        <Art seed={a.id} />
        {a.promoted && <span className="badge"><Icon n="star" fill /> برجسته</span>}
        <span className="rate"><Icon n="star" fill /> {fa(a.rating)}</span>
        <div className="acard-label">
          <div><h3>{a.name}</h3><p><span>{a.cat}</span><i aria-hidden="true" /><span>{a.city}</span></p></div>
          <span className="go" aria-hidden="true"><Icon n="arrow" /></span>
        </div>
      </div>
    </article>
  )
}

/* اطلاعات تماس: قفل شفاف → با توکن باز می‌شود، با امکان تماس، ایمیل و کپی */
const FA = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d])
const NUM = '۰۱۲۳۴۵۶۷۸۹', ALPHA = 'abcdefghijklmnopqrstuvwxyz0123456789'
function Scramble({ text, chars }) {
  const [t, setT] = useState(text.replace(/[^\s@.]/g, '•'))
  useEffect(() => {
    let f = 0
    const id = setInterval(() => { f++; setT(text.split('').map((c, i) => (/[\s@.]/.test(c) || i < f / 1.3) ? c : chars[Math.floor(Math.random() * chars.length)]).join('')); if (f > text.length * 1.3 + 2) { clearInterval(id); setT(text) } }, 36)
    return () => clearInterval(id)
  }, [text])
  return <span dir="ltr">{t}</span>
}
function CopyBtn({ value }) {
  const [ok, setOk] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(value); } catch { const t = document.createElement('textarea'); t.value = value; document.body.appendChild(t); t.select(); try { document.execCommand('copy') } catch {} t.remove() } setOk(true); setTimeout(() => setOk(false), 1600) }
  return <button type="button" className={'cbtn' + (ok ? ' ok' : '')} onClick={copy} aria-label="کپی"><Icon n={ok ? 'check' : 'copy'} /><span>{ok ? 'کپی شد' : 'کپی'}</span></button>
}
export function ContactBox({ a }) {
  const { user, tokens, unlocked, unlock } = useStore(); const [confirm, setConfirm] = useState(false)
  const isOpen = unlocked.includes(a.id)
  const phoneFa = FA(a.phone), tel = a.phone.replace(/\s/g, '')
  const maskP = phoneFa.slice(0, 4) + ' ••• ••••', maskE = '••••••@' + '••••••.ir'
  const click = () => { if (!user) return go('/signup'); if (tokens < CONTACT_COST) return go('/wallet'); setConfirm(true) }
  return (
    <aside className={'contact' + (isOpen ? ' open' : '')} aria-live="polite">
      <header className="c-head"><span className="c-ic"><Icon n={isOpen ? 'check' : 'lock'} /></span><div><h4>اطلاعات تماس</h4><small>{isOpen ? 'ارتباط باز شد؛ همین حالا پیام بدهید' : 'با توکن باز می‌شود'}</small></div></header>
      <div className="c-row">
        <span className="c-l"><Icon n="phone" /> شماره تماس</span>
        <b className={'c-v' + (isOpen ? '' : ' mask')}>{isOpen ? <Scramble text={phoneFa} chars={NUM} /> : <span dir="ltr">{maskP}</span>}</b>
        {isOpen && <div className="c-a"><a className="abtn" href={'tel:' + tel}><Icon n="phone" /> تماس</a><CopyBtn value={tel} /></div>}
      </div>
      <div className="c-row">
        <span className="c-l"><Icon n="mail" /> ایمیل</span>
        <b className={'c-v' + (isOpen ? '' : ' mask')}>{isOpen ? <Scramble text={a.email} chars={ALPHA} /> : <span dir="ltr">{maskE}</span>}</b>
        {isOpen && <div className="c-a"><a className="abtn" href={'mailto:' + a.email}><Icon n="send" /> ارسال ایمیل</a><CopyBtn value={a.email} /></div>}
      </div>
      {!isOpen && <>
        <Btn kind="lime" onClick={click}>باز کردن اطلاعات تماس <span className="cost"><Icon n="coin" /> {fa(CONTACT_COST)} توکن</span></Btn>
        <small className="c-note">{user ? `موجودی شما: ${fa(tokens)} توکن` : 'برای مشاهده باید ثبت‌نام کنید و توکن بخرید.'}</small>
      </>}
      {confirm && createPortal(<div className="modal" onClick={() => setConfirm(false)}><div className="sheet" role="dialog" aria-modal="true" aria-label="تأیید نمایش اطلاعات تماس" onClick={e => e.stopPropagation()}>
        <h3>باز کردن اطلاعات تماس {a.name}</h3>
        <p>{fa(CONTACT_COST)} توکن از موجودی شما ({fa(tokens)} توکن) کسر می‌شود و اطلاعات تماس برای همیشه برایتان باز می‌ماند.</p>
        <div className="row"><Btn kind="lime" onClick={e => { const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 'coin', 18); unlock(a.id, CONTACT_COST); setConfirm(false) }}>تأیید و پرداخت</Btn><Btn kind="ghost" onClick={() => setConfirm(false)}>انصراف</Btn></div>
      </div></div>, document.body)}
    </aside>
  )
}
