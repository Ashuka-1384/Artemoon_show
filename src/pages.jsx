import { useEffect, useRef, useState } from 'react'
import { useStore, go } from './store.jsx'
import { ARTISTS, CATEGORIES, CAT_INFO, CONTACT_COST, GOALS, LEVELS, PACKS, TEASER_URL } from './data.js'
import { ArtistCard, Avatar, Btn, ContactBox, Icon } from './ui.jsx'
import { News } from './admin.jsx'
import { phoneKey } from './data.js'
import { Art, ACC, Count, LitText, Marquee, MoonPhase, Reveal, Split, burst, fa, reduced, useInView } from './fx.jsx'

/* ============================== هیرو ============================== */
function Hero() {
  const v = useRef(null), sec = useRef(null)
  const [playing, setPlaying] = useState(true); const [muted, setMuted] = useState(true)
  const toggle = () => { const el = v.current; if (!el) return; if (el.paused) { el.play().catch(() => {}); setPlaying(true) } else { el.pause(); setPlaying(false) } }
  const sound = () => { const el = v.current; if (!el) return; el.muted = !el.muted; setMuted(el.muted) }
  /* عدسیِ رنگ: ویدیو خاکستری است و زیر نشانگر، سبز و زنده می‌شود؛ لوگو هم کمی با نشانگر می‌چرخد */
  useEffect(() => {
    const el = sec.current; if (!el || reduced()) return
    let tx = .5, ty = .5, x = .5, y = .5, raf, auto = !matchMedia('(pointer:fine)').matches
    const mv = e => { const b = el.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; auto = false }
    const loop = t => { if (auto) { tx = .5 + Math.cos(t / 2600) * .3; ty = .45 + Math.sin(t / 1900) * .25 }
      x += (tx - x) * .08; y += (ty - y) * .08; el.style.setProperty('--mx', (x * 100).toFixed(2) + '%'); el.style.setProperty('--my', (y * 100).toFixed(2) + '%'); raf = requestAnimationFrame(loop) }
    el.addEventListener('pointermove', mv); raf = requestAnimationFrame(loop)
    return () => { el.removeEventListener('pointermove', mv); cancelAnimationFrame(raf) }
  }, [])
  const feats = [['brush', 'پروفایل هنری با نمونه‌کار'], ['coin', 'دسترسی به راه‌های ارتباطی با توکن'], ['trophy', 'چالش یک‌به‌یک با رأی جامعه']]
  return <section className="hero" ref={sec}>
    <video ref={v} src={TEASER_URL} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
    <div className="hero-tone" /><div className="hero-lens" /><div className="hero-cols" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="hero-main">
      <h1 className="hero-h" aria-label="تبدیل هنر به صنعت">
        <Split as="span" text="تبدیل هنر" now delay={350} />
        <Split as="span" text="به صنعت" now delay={650} />
      </h1>
    </div>
    <div className="hero-side">
      <div className="hero-logo" aria-hidden="true">
        <i className="glow" /><i className="orbit" />
        <span className="lg"><img src="/logo.png" alt="" /></span>
      </div>
      <div className="hero-aside">
      <p className="hero-desc">در آرتمون پروفایل و نمونه‌کارهایت را منتشر می‌کنی، در لیست هنرمندان دیده می‌شوی و با توکن به اطلاعات تماس هنرمند دلخواهت می‌رسی. با هنرمندان هم‌حوزه‌ات هم وارد چالش می‌شوی.</p>
      <div className="row"><Btn kind="lime" href="#/signup">ساخت پروفایل هنری</Btn><Btn kind="glass" href="#/artists">مشاهده هنرمندان</Btn></div>
    </div>
    </div>
    <div className="hero-foot">
      <ul>{feats.map(([i, t], k) => <li key={t} style={{ '--k': k }}><span className="ibub"><Icon n={i} /></span>{t}</li>)}</ul>
      <div className="teaser-ctl"><span>تیزر آرتمون</span>
        <button onClick={sound} aria-label={muted ? 'پخش صدا' : 'قطع صدا'}><Icon n={muted ? 'mute' : 'vol'} /></button>
        <button onClick={toggle} aria-label={playing ? 'توقف ویدیو' : 'پخش ویدیو'}><Icon n={playing ? 'pause' : 'play'} /></button></div>
    </div>
  </section>
}

/* ============================== میدان چالش ============================== */
function Arena() {
  const [ref, on] = useInView({ t: .25 })
  const steps = [['users', 'دعوت هم‌حوزه', 'برای هنرمند هم‌حوزه‌ات درخواست چالش بفرست.'], ['clock', 'زمان و توکن', 'یک تا چهار هفته و مقدار توکن را تعیین کنید.'], ['image', 'ثبت اثر', 'هر نفر یک اثر مرتبط با حوزه‌اش را بارگذاری می‌کند.'], ['trophy', 'رأی و جایزه', 'بیشترین رأی، همه توکن‌ها را می‌برد.']]
  return <section className={'arena' + (on ? ' in' : '')} ref={ref}>
    <div className="arena-head">
      <Split text="دو اثر، یک جایزه" as="h2" />
      <div><p>دو هنرمند هم‌حوزه، یک مدت مشخص و مقداری توکن؛ بقیه جامعه هنری آثار را می‌بینند و رأی می‌دهند. برنده، کل توکن‌های چالش را می‌برد.</p>
        <div className="row"><Btn kind="lime" href="#/challenges">مشاهده چالش‌های فعال</Btn><Btn kind="glass" href="#/challenges/mine">پنل چالش‌های من</Btn></div></div>
    </div>
    <div className="duel" aria-label="نمونه‌ای از یک چالش">
      <figure className="side a"><Art seed="arena-a" /><figcaption><b>سارا کیانی</b><span>پشت شیشه باران</span></figcaption><em><Count to={42} /></em></figure>
      <div className="pot"><div className="coins"><i /><i /><i /><i /><i /></div><b>{fa(10)}</b><span>توکن وسط میز</span></div>
      <figure className="side b"><Art seed="arena-b" /><figcaption><b>آرمان رضایی</b><span>آخرین چراغ خانه</span></figcaption><em><Count to={36} /></em></figure>
    </div>
    <div className="tug" aria-hidden="true"><i className="ta" /><i className="tb" /><span className="knot"><Icon n="coin" /></span></div>
    <ol className="arena-steps">{steps.map(([i, t, d], k) => <li key={t} style={{ '--k': k }}><span className="ibub"><Icon n={i} /></span><b>{t}</b><p>{d}</p></li>)}</ol>
  </section>
}

/* ============================== مانیفست ============================== */
function Manifest() {
  const a = ARTISTS[0]; const stats = [[ARTISTS.length, 'هنرمند عضو'], [CATEGORIES.length, 'حوزه هنری'], [CONTACT_COST, 'توکن برای ارتباط'], [10, 'توکن جایزه یک چالش']]
  return <section className="manifest" id="manifest">
    <div className="mf-grid">
      <div className="mf-text">
        <span className="mf-tag"><Icon n="leaf" /> درباره آرتمون</span>
        <LitText text="آرتمون جایی است که هنرمند فقط دیده نمی‌شود؛ {پیدا} می‌شود، صدا می‌زند و با اثرش به {میدان} می‌آید. اینجا هر پروفایل یک {ویترین} است و هر چالش یک {نمایش} {زنده}." />
      </div>
      <div className="mf-vis" aria-hidden="true">
        <div className="mf-card pa"><div className="mf-art"><Art seed={a.id} /></div><div className="mf-cap"><b>{a.name}</b><small>{a.cat} / {a.city}</small></div><span className="mf-lab">ویترین</span></div>
        <div className="mf-card pb">
          <div className="mf-vs"><Avatar a={{ name: 'سارا', id: 'sara' }} size="lg" /><em>VS</em><Avatar a={{ name: 'آرمان', id: 'you' }} size="lg" /></div>
          <div className="mf-tug"><i /><span><Icon n="coin" /></span></div>
          <div className="mf-pr"><b>{fa(10)} توکن</b><small>جایزه برنده</small></div><span className="mf-lab">نمایش زنده</span>
        </div>
      </div>
    </div>
    <dl className="mf-stats">{stats.map(([n, t]) => <div key={t}><dt><Count to={n} /></dt><dd>{t}</dd></div>)}</dl>
  </section>
}

/* ============================== حوزه‌های هنری ============================== */
function CatGrid() {
  return <section className="cats">
    <header className="sec-head"><Split text="حوزه‌های هنری" as="h2" /><p>یازده حوزه، یک جامعه. حوزه‌ات را انتخاب کن و مستقیم به فهرست هنرمندان همان حوزه برو.</p></header>
    <ul className="cgrid">{CATEGORIES.map((c, i) => {
      const list = ARTISTS.filter(a => a.cat === c)
      return <li key={c} className={'ctile t' + i} style={{ '--c': ACC[i % ACC.length] }}>
        <a href={'#/artists'} onClick={e => { e.preventDefault(); sessionStorage.setItem('cat', c); go('/artists') }} data-cursor="مشاهده">
          <Art seed={'cat-' + c} />
          <span className="ct-top"><span className="ct-n">{fa(list.length)} هنرمند</span><span className="ct-go"><Icon n="arrow" /></span></span>
          <span className="ct-cap"><b>{c}</b><small>{CAT_INFO[c]}</small>
            {list.length > 0 && <span className="ct-av">{list.slice(0, 3).map(a => <Avatar key={a.id} a={a} size="sm" />)}</span>}</span>
        </a></li>
    })}</ul>
  </section>
}

export function Home() {
  const { hidden } = useStore()
  const promoted = ARTISTS.filter(a => a.promoted && !hidden(a.name))
  const how = [['۱', 'ثبت‌نام و ساخت پروفایل', 'اطلاعات حرفه‌ای و حداقل یک نمونه‌کار ثبت کنید.', 'users'], ['۲', 'دیده‌شدن در شبکه', 'پروفایل شما در لیست هنرمندان نمایش داده می‌شود.', 'star'], ['۳', 'ارتباط با توکن', 'با توکن به اطلاعات تماس هنرمند دلخواه دسترسی پیدا کنید.', 'coin']]
  return <>
    <Hero />
    <div className="bands" aria-hidden="true"><Marquee items={CATEGORIES} className="m1" /><Marquee items={CATEGORIES.slice().reverse()} rev className="m2" /></div>

    <News />
    <Manifest />

    <section className="sec featured">
      <header className="sec-head"><div><Split text="هنرمندان برجسته" as="h2" /><p>هنرمندانی که با ارتقای پروفایل، در صدر نمایش هستند.</p></div><Btn kind="ghost" href="#/artists">همه هنرمندان</Btn></header>
      <div className="fgrid-home">{promoted.map((a, i) => <ArtistCard key={a.id} a={a} big={i === 0} />)}</div>
      <div className="promo"><div><b>می‌خواهید اینجا باشید؟</b><span>با ارتقای پروفایل، در صدر هنرمندان برجسته دیده شوید.</span></div><Btn kind="ink" href="#/profile">ارتقای پروفایل</Btn></div>
    </section>

    <Arena />

    <section className="sec how">
      <header className="sec-head"><Split text="آرتمون چگونه کار می‌کند؟" as="h2" /></header>
      <div className="how-grid">{how.map(([n, t, d, ic], i) => <Reveal key={n} kind="wipe" delay={i * 140} className="hstep"><span className="num">{n}</span><span className="ibub"><Icon n={ic} /></span><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
    </section>

    <CatGrid />

    <section className="finale">
      <div className="fin-moon" aria-hidden="true"><img src="/logo.png" alt="" /></div>
      <Split text="ماه را با جوانه‌ات روشن کن" as="h2" />
      <Btn kind="ink" href="#/signup">ساخت پروفایل هنری</Btn>
    </section>
  </>
}

/* ============================== هنرمندان ============================== */
export function Artists() {
  const { hidden } = useStore()
  const [q, setQ] = useState(''), [cat, setCat] = useState(sessionStorage.getItem('cat') || ''), [city, setCity] = useState('')
  const cities = [...new Set(ARTISTS.map(a => a.city))]
  const list = ARTISTS.filter(a => !hidden(a.name) && (!cat || a.cat === cat) && (!city || a.city === city) && (a.name + a.skills).includes(q)).sort((x, y) => y.promoted - x.promoted)
  return <section className="page artists">
    <header className="page-head"><div><Split text="هنرمندان آرتمون" as="h1" now /><p>پروفایل‌ها را ببین، با توکن ارتباط بگیر و برای چالش دعوت کن.</p></div><div className="bignum"><b>{fa(list.length)}</b><span>هنرمند در فهرست</span></div></header>
    <div className="filters">
      <label className="fld grow"><span>جست‌وجو</span><input placeholder="نام یا مهارت…" value={q} onChange={e => setQ(e.target.value)} /></label>
      <label className="fld"><span>حوزه</span><select value={cat} onChange={e => { setCat(e.target.value); sessionStorage.setItem('cat', e.target.value) }}><option value="">همه حوزه‌ها</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
      <label className="fld"><span>شهر</span><select value={city} onChange={e => setCity(e.target.value)}><option value="">همه شهرها</option>{cities.map(c => <option key={c}>{c}</option>)}</select></label>
    </div>
    <div className="agrid">{list.map(a => <ArtistCard key={a.id} a={a} />)}</div>
    {!list.length && <div className="empty"><MoonPhase p={.15} /><h3>هنرمندی پیدا نشد</h3><p>فیلترها را کمی باز کن یا جست‌وجو را پاک کن.</p></div>}
  </section>
}

export function ArtistProfile({ id }) {
  const { hidden } = useStore()
  const a = ARTISTS.find(x => x.id === id); if (!a || hidden(a.name)) return <section className="page"><h1>هنرمند پیدا نشد</h1><Btn href="#/artists">بازگشت به هنرمندان</Btn></section>
  return <section className="pf">
    <div className="pf-cover"><Art seed={a.id} /><a className="back" href="#/artists"><Icon n="arrowR" /> همه هنرمندان</a></div>
    <div className="pf-grid">
      <div className="pf-main">
        <Avatar a={a} size="xl" />
        <p className="kicker">{a.cat} از {a.city}، فعال از {fa(a.year)}</p>
        <Split text={a.name} as="h1" now />
        <div className="tags"><span>{a.level}</span><span><Icon n="star" fill /> {fa(a.rating)}</span></div>
        <h3>درباره هنرمند</h3><p className="lead">{a.bio}</p>
        <h3>مهارت‌ها</h3><div className="tags">{a.skills.split('،').map(s => <span key={s}>{s.trim()}</span>)}</div>
        <h3>نمونه‌کارها</h3>
        <div className="gallery">{a.works.map((w, i) => <Reveal as="figure" key={w} delay={i * 120} className={'g' + i}><Art seed={a.id * 17 + i} /><figcaption>{w}</figcaption></Reveal>)}</div>
        <ChallengeInvite artist={a} />
      </div>
      <ContactBox a={a} />
    </div>
  </section>
}

function ChallengeInvite({ artist }) {
  const { user } = useStore(); const [message, setMessage] = useState('')
  const send = e => {
    if (!user) { go('/signup'); return }
    if (user.cat !== artist.cat) { setMessage('فقط هنرمندان هم‌حوزه می‌توانند به یکدیگر درخواست چالش ارسال کنند.'); return }
    if ((user.stage || user.name) === artist.name) { setMessage('امکان ارسال درخواست به پروفایل خودتان وجود ندارد.'); return }
    let requests = []; try { requests = JSON.parse(localStorage.getItem('am_requests')) || [] } catch {}
    if (requests.some(r => r.from === (user.stage || user.name) && r.to === artist.name && r.status === 'pending')) { setMessage('برای این هنرمند درخواست در انتظار پاسخ دارید.'); return }
    requests.unshift({ id: Date.now(), from: user.stage || user.name, to: artist.name, category: user.cat, title: `چالش ${user.cat} با ${artist.stage || artist.name}`, status: 'pending', text: `درخواست رقابت هنری در حوزه ${user.cat}.` })
    try { localStorage.setItem('am_requests', JSON.stringify(requests)) } catch {}
    const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 'leaf', 22)
    setMessage('درخواست چالش ارسال شد؛ پس از پذیرش، چالش در پنل شما نمایش داده می‌شود.')
  }
  return <div className="invite"><div className="vs-mark" aria-hidden="true">VS</div><div><h3>به چالش دعوتش کن</h3><p>درخواست چالش فقط بین هنرمندان یک حوزه قابل ارسال است.</p></div><Btn kind="lime" onClick={send}>ارسال درخواست چالش <Icon n="send" /></Btn>{message && <p className="notice" role="status">{message}</p>}</div>
}

/* ============================== ثبت‌نام ============================== */
export function Signup() {
  const { setUser, user, accounts, setAccounts } = useStore()
  const [f, setF] = useState({ name: '', nid: '', email: '', phone: '', pass: '', pass2: '', stage: '', cat: '', skills: '', level: '', path: '', year: '', city: '', bio: '', goals: [], wtitle: '', wtype: '', wrole: '', t1: false, t2: false, t3: false })
  const [err, setErr] = useState(''); const [file, setFile] = useState('')
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))
  const toggle = g => set('goals', f.goals.includes(g) ? f.goals.filter(x => x !== g) : [...f.goals, g])
  const submit = e => {
    e.preventDefault()
    if (f.pass !== f.pass2) return setErr('رمز عبور و تکرار آن یکسان نیست.')
    if (!f.t1 || !f.t2 || !f.t3) return setErr('لطفاً هر سه تأیید نهایی را انتخاب کنید.')
    const phone = phoneKey(f.phone)
    if (accounts.some(a => a.phone === phone)) return setErr('با این شماره قبلاً حساب ساخته شده است.')
    const { pass, pass2, ...profile } = f
    setAccounts(l => [...l, { phone, name: f.name, pass, role: 'user', active: true }])
    try { localStorage.setItem('am_profile_' + phone, JSON.stringify(profile)) } catch {}
    setErr(''); setUser(profile); go('/profile')
  }
  const R = (k, label, type = 'text') => <label className="fld">{label}<input required type={type} value={f[k]} onChange={e => set(k, e.target.value)} /></label>
  const done = [f.name && f.nid && f.email && f.phone && f.pass && f.pass2, f.cat && f.skills && f.level && f.path && f.city, f.bio && f.goals.length, f.wtitle && f.wtype && f.wrole && file, f.t1 && f.t2 && f.t3].map(Boolean)
  const stepN = ['اطلاعات حساب', 'پروفایل هنری', 'درباره شما', 'نمونه‌کار', 'تأیید نهایی']
  return <section className="page signup">
    <aside className="su-side"><div className="su-sticky">
      <Split text="پروفایل هنری‌ات را بساز" as="h1" now />
      <p>برای ساخت پروفایل حرفه‌ای، اطلاعات را تکمیل کنید. هر بخش که کامل شود، ماه کمی روشن‌تر می‌شود.</p>
      <div className="su-moon"><MoonPhase p={done.filter(Boolean).length / 5} /><span>{fa(done.filter(Boolean).length)} از {fa(5)}</span></div>
      <ol>{stepN.map((t, i) => <li key={t} className={done[i] ? 'ok' : ''}><span>{done[i] ? <Icon n="check" /> : fa(i + 1)}</span>{t}</li>)}</ol>
    </div></aside>
    <form onSubmit={submit} className="su-form">
      <fieldset><legend>اطلاعات حساب</legend><div className="fg">
        {R('name', 'نام و نام خانوادگی *')}{R('nid', 'کد ملی *')}{R('email', 'ایمیل *', 'email')}{R('phone', 'شماره موبایل *', 'tel')}{R('pass', 'رمز عبور *', 'password')}{R('pass2', 'تکرار رمز عبور *', 'password')}</div></fieldset>
      <fieldset><legend>پروفایل هنری</legend><div className="fg">
        <label className="fld">نام هنری<input value={f.stage} onChange={e => set('stage', e.target.value)} /></label>
        <label className="fld">حوزه اصلی *<select required value={f.cat} onChange={e => set('cat', e.target.value)}><option value="">انتخاب کنید</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
        {R('skills', 'حوزه‌های تخصصی / مهارت‌ها *')}
        <label className="fld">سطح فعالیت *<select required value={f.level} onChange={e => set('level', e.target.value)}><option value="">انتخاب کنید</option>{[...LEVELS, 'سایر'].map(c => <option key={c}>{c}</option>)}</select></label>
        <label className="fld">نوع مسیر هنری *<select required value={f.path} onChange={e => set('path', e.target.value)}><option value="">انتخاب کنید</option><option>دانشگاهی</option><option>تجربی</option><option>دانشگاهی + تجربی</option></select></label>
        <label className="fld">سال شروع فعالیت<input value={f.year} onChange={e => set('year', e.target.value)} /></label>{R('city', 'شهر محل فعالیت *')}</div></fieldset>
      <fieldset><legend>درباره شما</legend>
        <label className="fld">خودتان را معرفی کنید *<textarea required rows="4" placeholder="در چند جمله درباره مسیر، علایق و نگاه هنری خود بنویسید." value={f.bio} onChange={e => set('bio', e.target.value)} /></label>
        <p className="q">در حال حاضر به دنبال چه چیزی هستید؟ *</p>
        <div className="chips">{GOALS.map((g, i) => <button type="button" key={g} aria-pressed={f.goals.includes(g)} className={f.goals.includes(g) ? 'on' : ''} style={{ '--c': ACC[i % ACC.length] }} onClick={() => toggle(g)}>{g}</button>)}</div></fieldset>
      <fieldset><legend>نمونه‌کار (حداقل یک نمونه الزامی است)</legend>
        <label className="drop">
          <Icon n="plus" /><b>{file || 'آپلود نمونه‌کار اصلی *'}</b><small>عکس، ویدئو، صوت، PDF یا متن</small>
          <input type="file" required accept="image/*,video/*,audio/*,.pdf,.txt" onChange={e => setFile(e.target.files?.[0]?.name || '')} /></label>
        <div className="fg">{R('wtitle', 'عنوان اثر *')}{R('wtype', 'نوع اثر *')}{R('wrole', 'نقش شما در خلق اثر *')}<label className="fld">لینک نمونه‌کار (اختیاری)<input type="url" /></label></div>
        <small className="hint">با ارسال اثر، تأیید می‌کنید که حق ارسال و نمایش آن را در آرتمون دارید.</small></fieldset>
      <fieldset><legend>تأیید نهایی</legend>
        {[['t1', <>قوانین و شرایط استفاده را مطالعه کرده‌ام و می‌پذیرم. (<a href="#/terms">مشاهده</a>)</>], ['t2', 'اطلاعات واردشده متعلق به من و کاملاً صحیح است.'], ['t3', 'نمونه‌کار ارسالی متعلق به من است یا حقوق لازم را دارم.']].map(([k, t]) =>
          <label key={k} className="check"><input type="checkbox" checked={f[k]} onChange={e => set(k, e.target.checked)} /><i><Icon n="check" /></i><span>{t}</span></label>)}
        {err && <p className="err" role="alert">{err}</p>}<Btn kind="lime" type="submit">ثبت‌نام و ساخت پروفایل هنرمند</Btn></fieldset>
      {user && <p className="hint">شما قبلاً ثبت‌نام کرده‌اید؛ <a href="#/profile">رفتن به پروفایل</a></p>}
    </form>
  </section>
}

export function Profile() {
  const { user, setUser, tokens } = useStore(); const [promo, setPromo] = useState(false)
  if (!user) return <section className="page center"><div className="empty"><MoonPhase p={.1} /><h1>ابتدا ثبت‌نام کنید</h1><p>برای دیدن پروفایل، یک حساب هنری بسازید.</p><Btn kind="lime" href="#/signup">ثبت‌نام</Btn></div></section>
  const me = { id: 'me', name: user.name }
  return <section className="pf">
    <div className="pf-cover"><Art seed={'me' + user.name} /></div>
    <div className="pf-grid">
      <div className="pf-main">
        <Avatar a={me} size="xl" />
        <p className="kicker">{user.cat} از {user.city}</p>
        <Split text={user.stage || user.name} as="h1" now />
        <div className="tags"><span>{user.level}</span><span>{user.path}</span></div>
        <h3>درباره من</h3><p className="lead">{user.bio}</p>
        <h3>مهارت‌ها</h3><p>{user.skills}</p>
        <h3>اهداف</h3><div className="tags">{user.goals.map(g => <span key={g}>{g}</span>)}</div>
        <div className="row"><Btn kind="ghost" sm onClick={() => alert('ویرایش پروفایل در نسخه بعد فعال می‌شود.')}>ویرایش پروفایل</Btn><Btn kind="ghost" sm onClick={() => { setUser(null); go('/') }}>خروج</Btn></div>
      </div>
      <aside className="contact open"><h4>کیف توکن</h4><p className="big"><Icon n="coin" /> <Count to={tokens} /></p><Btn sm kind="lime" href="#/wallet">خرید توکن</Btn>
        <h4>ارتقای پروفایل</h4><p>با خرید جایگاه تبلیغاتی، در بخش «هنرمندان برجسته» نمایش داده شوید.</p>
        <Btn kind="lime" onClick={() => setPromo(true)}>خرید جایگاه تبلیغاتی</Btn>{promo && <small>نمایشی: درگاه پرداخت در فاز بک‌اند متصل می‌شود.</small>}</aside>
    </div>
  </section>
}

/* ============================== کیف توکن ============================== */
export function Wallet() {
  const { tokens, setTokens, user } = useStore(); const [msg, setMsg] = useState('')
  const buy = (p, e) => { if (!user) return go('/signup'); const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 'coin', 28); setTokens(tokens + p.tokens); setMsg(`${fa(p.tokens)} توکن (نمایشی) به کیف شما اضافه شد.`) }
  return <section className="page wallet">
    <header className="page-head"><div><Split text="کیف توکن" as="h1" now /><p>توکن‌ها اعتبار مجازی داخل پلتفرم‌اند و ارزش نقدی مستقل ندارند.</p></div>
      <div className="balance"><span>موجودی شما</span><b><span className="coin3d" aria-hidden="true"><i>T</i></span><Count to={tokens} /></b></div></header>
    <div className="packs">{PACKS.map(p => <article key={p.id} className={'ticket' + (p.hot ? ' hot' : '')} style={{ '--c': ACC[p.id * 2 % 6] }}>
      {p.hot && <span className="badge">{p.note}</span>}
      <h2><b>{fa(p.tokens)}</b> توکن</h2>{!p.hot && <p>{p.note}</p>}
      <div className="perf" aria-hidden="true" />
      <p className="price">{p.price} <small>تومان</small></p><Btn kind={p.hot ? 'ink' : 'lime'} onClick={e => buy(p, e)}>خرید</Btn></article>)}</div>
    {msg && <p className="notice center" role="status">{msg}</p>}
  </section>
}

export function Terms() {
  const t = [['حساب کاربری و استفاده قابل قبول', 'کاربران مسئول ارائه اطلاعات دقیق و حفظ امنیت حساب خود هستند. کلاهبرداری، جعل هویت، سرقت ادبی، آزار و دستکاری رتبه‌بندی ممنوع است.'], ['معرفی، پرداخت‌ها و امتیازها', 'امتیازها و توکن‌های آرتمون اعتبار مجازی پلتفرم‌اند و ارزش نقدی مستقل ندارند. بازپرداخت یا انتقال تابع قوانین آرتمون است.'], ['آثار هنری و مالکیت معنوی', 'کاربران مالک آثار خود هستند و مسئول داشتن حقوق لازم برای آپلود آن‌ها. نقض حق چاپ ممنوع است.'], ['چالش‌ها، بازار و انجمن', 'هر سرویس قوانین خاص خود را دارد و آرتمون می‌تواند محتوای ناقض را بررسی، حذف یا محدود کند.'], ['مسئولیت و تغییرات', 'آرتمون بستری برای ارتباط است و کیفیت یا پرداخت خدمات شخص ثالث را تضمین نمی‌کند. ادامه استفاده به معنی پذیرش تغییرات است.']]
  return <section className="page terms"><header className="page-head"><div><Split text="قوانین و شرایط استفاده" as="h1" now /><p>قواعد بازی، کوتاه و روشن.</p></div></header>
    <div className="clauses">{t.map(([h, p], i) => <Reveal key={h} kind="line" className="clause"><span className="cn">{fa(i + 1)}</span><div><h3>{h}</h3><p>{p}</p></div></Reveal>)}</div></section>
}
