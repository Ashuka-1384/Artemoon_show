import { useEffect, useId, useRef, useState } from 'react'

export const fa = n => Number(n).toLocaleString('fa-IR')
export const ACC = ['#C9F31D', '#FF5A7A', '#6F4CFF', '#FFC62B', '#1E9B52', '#37D0C6']
export const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- تصادفی قطعی برای آثار تولیدی ---------- */
const hash = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)
const rng = seed => { let s = seed | 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }

/* اثر هنری تولیدی: هر هنرمند / هر اثر یک پوستر یکتا */
export function Art({ seed = 1, className = '', still }) {
  const r = rng(hash(seed) * 7919 + 13)
  const pick = a => a[Math.floor(r() * a.length)]
  const grounds = ['#E2E5E1', '#101614', '#0B2A1C', '#F2F3F0', '#C9F31D', '#6F4CFF', '#FF5A7A']
  const bg = pick(grounds)
  const dark = ['#101614', '#0B2A1C', '#6F4CFF'].includes(bg)
  const pal = ACC.concat(dark ? ['#F2F3F0'] : ['#101614', '#101614']).filter(c => c !== bg)
  const n = 5 + Math.floor(r() * 3)
  const shapes = Array.from({ length: n }, (_, i) => {
    const t = pick(['circle', 'circle', 'arc', 'ring', 'bars', 'dots', 'quarter'])
    const c = pick(pal); const x = 40 + r() * 320; const y = 50 + r() * 400; const s = 50 + r() * 130
    const rot = Math.floor(r() * 4) * 90
    let el = null
    if (t === 'circle') el = <circle cx={0} cy={0} r={s * .8} fill={c} />
    if (t === 'ring') el = <circle cx={0} cy={0} r={s * .8} fill="none" stroke={c} strokeWidth={10 + r() * 16} />
    if (t === 'arc') el = <path d={`M${-s},0A${s},${s} 0 0 1 ${s},0Z`} fill={c} />
    if (t === 'quarter') el = <path d={`M0,0L${s * 1.4},0A${s * 1.4},${s * 1.4} 0 0 1 0,${s * 1.4}Z`} fill={c} />
    if (t === 'bars') el = <g>{[0, 1, 2, 3, 4].map(k => <rect key={k} x={-s} y={k * 16 - 40} width={s * 2} height={9} rx={4.5} fill={c} />)}</g>
    if (t === 'dots') el = <g fill={c}>{[0, 1, 2, 3].flatMap(a => [0, 1, 2, 3].map(b => <circle key={a + '' + b} cx={a * 22 - 33} cy={b * 22 - 33} r={5} />))}</g>
    return <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}><g className={still ? '' : 'art-s'} style={{ '--d': i, '--k': i % 2 ? 1 : -1 }}>{el}</g></g>
  })
  return (
    <svg className={'art ' + className} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="500" fill={bg} />{shapes}
    </svg>
  )
}

/* ---------- آشکارسازی با پرده‌ی کلیپ (نه fade ساده) ---------- */
export function useInView(opts = {}) {
  const ref = useRef(null); const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (reduced()) { setOn(true); return }
    const th = opts.t ?? .18
    const check = () => {
      const r = el.getBoundingClientRect(), vh = innerHeight
      const vis = Math.min(r.bottom, vh * .96) - Math.max(r.top, 0)
      if (r.height > 0 && vis > Math.min(r.height, vh * .9) * th) { setOn(true); off() }
    }
    const off = () => { removeEventListener('scroll', check); removeEventListener('resize', check) }
    addEventListener('scroll', check, { passive: true }); addEventListener('resize', check); check()
    const t = setTimeout(check, 400)
    return () => { off(); clearTimeout(t) }
  }, [])
  return [ref, on]
}
export function Reveal({ as: T = 'div', kind = 'wipe', delay = 0, className = '', children, ...p }) {
  const [ref, on] = useInView()
  return <T ref={ref} className={`rv rv-${kind} ${on ? 'in' : ''} ${className}`} style={{ '--rd': delay + 'ms' }} {...p}>{children}</T>
}
/* تیتر با ماسک؛ هر واژه از زیر خط بالا می‌آید */
export function Split({ text, as: T = 'h2', className = '', delay = 0, now }) {
  const [ref, on] = useInView({ t: .3 })
  const live = now || on
  return <T ref={ref} className={'split ' + className + (live ? ' in' : '')} aria-label={text}>
    {text.split(' ').map((w, i) => [<span className="sw" key={i} aria-hidden="true"><span style={{ '--i': i, '--rd': delay + 'ms' }}>{w}</span></span>, ' '])}
  </T>
}

/* شمارنده */
export function Count({ to, dur = 1400 }) {
  const [ref, on] = useInView({ t: .5 }); const [v, setV] = useState(reduced() ? to : 0)
  useEffect(() => {
    if (!on || reduced()) { if (reduced()) setV(to); return }
    let raf, t0
    const f = t => { t0 ??= t; const p = Math.min(1, (t - t0) / dur); setV(Math.round(to * (1 - Math.pow(1 - p, 4)))); if (p < 1) raf = requestAnimationFrame(f) }
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf)
  }, [on, to])
  return <span ref={ref}>{fa(v)}</span>
}

/* متن مانیفست: با اسکرول واژه‌ها روشن می‌شوند؛ واژه‌های داخل {} تأکید رنگی می‌گیرند */
export function LitText({ text, className = '' }) {
  const words = text.split(' ').map(w => ({ w: w.replace(/[{}]/g, ''), em: /[{}]/.test(w) }))
  const ref = useRef(null); const [lit, setLit] = useState(reduced() ? words.length : 0)
  useEffect(() => {
    if (reduced()) return
    const f = () => { const el = ref.current; if (!el) return; const b = el.getBoundingClientRect(); const vh = innerHeight
      const p = Math.min(1, Math.max(0, (vh * .88 - b.top) / (b.height + vh * .3))); setLit(Math.round(p * words.length)) }
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f)
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f) }
  }, [])
  return <p ref={ref} className={'lit ' + className}>{words.map((o, i) => [<span key={i} className={(i < lit ? 'on ' : '') + (o.em ? 'em' : '')}>{o.w}</span>, ' '])}</p>
}

/* پیشرفتِ اسکرول → فاز ماه */
export function useScroll() {
  const [s, setS] = useState({ y: 0, p: 0, dir: 0 })
  useEffect(() => {
    let last = scrollY, raf
    const f = () => { raf = 0; const y = scrollY; const max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      setS(o => ({ y, p: Math.min(1, y / max), dir: Math.abs(y - last) < 6 ? o.dir : y > last ? 1 : -1 })); last = y }
    const on = () => { if (!raf) raf = requestAnimationFrame(f) }
    f(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [])
  return s
}
export function MoonPhase({ p }) {
  const id = 'mp' + useId().replace(/:/g, ''); const x = p * 30
  return <svg className="phase" viewBox="0 0 30 30" aria-hidden="true">
    <defs><mask id={id}><rect width="30" height="30" fill="#fff" /><circle cx={15 - x} cy="15" r="14.7" fill="#000" /></mask></defs>
    <circle cx="15" cy="15" r="14" fill="currentColor" opacity=".18" />
    <circle cx="15" cy="15" r="14" fill="currentColor" mask={`url(#${id})`} />
    <circle cx="15" cy="15" r="13.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
}

/* ---------- جرقه‌ی برگ و سکه ---------- */
export function burst(x, y, kind = 'leaf', n = 26) {
  if (reduced()) return
  const cols = kind === 'coin' ? ['#FFC62B', '#FFE08A', '#C9F31D'] : ACC
  for (let i = 0; i < n; i++) {
    const el = document.createElement('i'); el.className = 'conf conf-' + kind
    el.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % cols.length]}`
    document.body.appendChild(el)
    const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 190, g = 120 + Math.random() * 160
    el.animate([
      { transform: 'translate(-50%,-50%) scale(.2) rotate(0)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d - 60}px)) scale(1) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: .55 },
      { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.15}px),calc(-50% + ${Math.sin(a) * d + g}px)) scale(.8) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => el.remove()
  }
}
export const burstFrom = (e, kind, n) => { const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, kind, n) }

/* ---------- مکان‌نمای سفارشی ---------- */
export function Cursor() {
  const ref = useRef(null); const [lab, setLab] = useState('')
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches || reduced()) return
    const el = ref.current; let x = -50, y = -50, tx = -50, ty = -50, raf
    const mv = e => { tx = e.clientX; ty = e.clientY; const t = e.target.closest?.('a,button,[data-cursor],input,select,textarea,label')
      el.classList.toggle('hot', !!t); setLab(e.target.closest?.('[data-cursor]')?.dataset.cursor || ''); el.classList.add('vis') }
    const lv = () => el.classList.remove('vis')
    const loop = () => { x += (tx - x) * .2; y += (ty - y) * .2; el.style.transform = `translate(${x}px,${y}px)`; raf = requestAnimationFrame(loop) }
    addEventListener('mousemove', mv); document.addEventListener('mouseleave', lv); loop()
    return () => { removeEventListener('mousemove', mv); document.removeEventListener('mouseleave', lv); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ref} className={'cursor' + (lab ? ' lab' : '')} aria-hidden="true"><b>{lab}</b></div>
}

/* ---------- نوار متحرک ---------- */
export function Marquee({ items, rev, className = '' }) {
  const row = items.map((t, i) => <span key={i} className="mq-i">{t}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 15-14 0 10-5 15-13 15M5 19c2-4 5-7 9-9" /></svg></span>)
  return <div className={'mq ' + (rev ? 'rev ' : '') + className} aria-hidden="true"><div className="mq-t">{row}{row}</div><div className="mq-t">{row}{row}</div></div>
}
