import { useState } from 'react'
import { useStore, go } from './store.jsx'
import { CATEGORIES } from './data.js'
import { Avatar, Btn, Icon } from './ui.jsx'
import { Art, ACC, Count, MoonPhase, Reveal, Split, burst, fa } from './fx.jsx'

const seed = [
  { id: 101, title: 'روایت یک پنجره', category: 'نویسندگی', theme: 'یک داستان کوتاه درباره لحظه‌ای که مسیر زندگی تغییر می‌کند.', status: 'active', stake: 5, created: '۱۴۰۵/۰۷/۲۲', ends: '۳ روز دیگر', participants: [{ id: 'sara', name: 'سارا کیانی', stage: 'روایت‌گر', hue: 120, work: { title: 'پشت شیشه باران', desc: 'داستان کوتاه؛ ۸۰۰ کلمه', kind: 'متن', votes: 42 } }, { id: 'you', name: 'آرمان رضایی', stage: 'نویسنده', hue: 190, work: { title: 'آخرین چراغ خانه', desc: 'روایت کوتاه از یک شب بارانی', kind: 'متن', votes: 36 } }], votes: 78 },
  { id: 102, title: 'نور و سکوت', category: 'عکاسی', theme: 'با یک فریم، سکوت یک فضای شهری را ثبت کنید.', status: 'active', stake: 5, created: '۱۴۰۵/۰۷/۲۰', ends: '۵ روز دیگر', participants: [{ id: 'nilo', name: 'نیلوفر رضایی', stage: 'عکاس', hue: 40, work: { title: 'ساعت خلوت', desc: 'عکاسی خیابانی، نور طبیعی', kind: 'تصویر', votes: 28 } }, { id: 'armin', name: 'آرین مهرابی', stage: 'عکاس مستند', hue: 210, work: { title: 'میان رفت‌وآمد', desc: 'ثبت یک لحظه در شهر', kind: 'تصویر', votes: 31 } }], votes: 59 },
  { id: 103, title: 'ریتم شهر', category: 'نوازندگی', theme: 'یک اجرای کوتاه با الهام از صداهای شهر.', status: 'active', stake: 5, created: '۱۴۰۵/۰۷/۱۸', ends: '۱ روز دیگر', participants: [{ id: 'pooya', name: 'پویا صادقی', stage: 'موسیقی‌دان', hue: 280, work: { title: 'ساعت شلوغی', desc: 'اتود ریتمیک ۹۰ ثانیه‌ای', kind: 'صوت', votes: 51 } }, { id: 'amir', name: 'امیر جلالی', stage: 'نوازنده', hue: 70, work: { title: 'ایستگاه آخر', desc: 'بداهه‌نوازی کوتاه', kind: 'صوت', votes: 47 } }], votes: 98 },
  { id: 104, title: 'رنگِ خاطره', category: 'نقاشی', theme: 'خاطره‌ای را بدون استفاده از چهره به تصویر بکشید.', status: 'active', stake: 5, created: '۱۴۰۵/۰۷/۱۶', ends: '۶ روز دیگر', participants: [{ id: 'sara2', name: 'سارا کیانی', stage: 'نقاش', hue: 130, work: null }, { id: 'you2', name: 'آرمان رضایی', stage: 'هنرمند', hue: 200, work: null }], votes: 0 }
]
const read = () => { try { const v = JSON.parse(localStorage.getItem('am_challenges')); return v || seed } catch { return seed } }
const persist = v => { try { localStorage.setItem('am_challenges', JSON.stringify(v)) } catch {} }
const initialRequests = [{ id: 1, from: 'مریم فرهمند', category: 'نویسندگی', title: 'داستان در ۱۰۰ کلمه', status: 'pending', text: 'یک چالش کوتاه برای تمرین روایت مینیمال.' }, { id: 2, from: 'آرین مهرابی', category: 'عکاسی', title: 'پرتره با نور طبیعی', status: 'pending', text: 'ثبت یک پرتره صمیمی با نور پنجره.' }]

function Pill({ children, tone = '' }) { return <span className={'pill ' + tone}>{children}</span> }
function Head({ title, desc, action, n }) { return <header className="page-head"><div><Split text={title} as="h1" now /><p>{desc}</p></div>{action}{n}</header> }

/* طناب‌کشیِ رأی‌ها: نسبتِ دو طرف */
function Tug({ a = 0, b = 0, big }) {
  const t = a + b; const pa = t ? Math.round(a / t * 100) : 50
  return <div className={'tugbar' + (big ? ' big' : '')} role="img" aria-label={`${fa(a)} رأی در برابر ${fa(b)} رأی`}>
    <i className="pa" style={{ width: pa + '%' }} /><i className="pb" /><span className="kn" style={{ insetInlineStart: `calc(${pa}% - 14px)` }}><Icon n="coin" /></span>
  </div>
}

function ChallengeCard({ c, onOpen }) {
  const [A, B] = c.participants; const va = A?.work?.votes || 0, vb = B?.work?.votes || 0
  return <article className="vcard" onClick={() => onOpen(c.id)} tabIndex={0} onKeyDown={e => e.key === 'Enter' && onOpen(c.id)} data-cursor="ورود">
    <div className="vcard-top"><Pill>{c.category}</Pill><Pill tone="live"><i /> در جریان</Pill></div>
    <div className="vs">
      <div className="who"><Avatar a={{ name: A?.name || '؟', id: A?.id }} size="lg" /><b>{A?.name}</b></div>
      <span className="vs-b" aria-hidden="true">VS</span>
      <div className="who"><Avatar a={{ name: B?.name || '؟', id: B?.id || 'x' }} size="lg" /><b>{B?.name || 'منتظر حریف'}</b></div>
    </div>
    <h3>{c.title}</h3><p className="theme">{c.theme}</p>
    <Tug a={va} b={vb} />
    <div className="vstats"><span><Icon n="heart" /> {fa(c.votes || 0)} رأی</span><span><Icon n="clock" /> {c.ends}</span><span className="prize"><Icon n="coin" /> {fa((c.stake || 0) * 2)} توکن جایزه</span></div>
  </article>
}

export function Challenges() {
  const { user } = useStore(); const [items, setItems] = useState(read); const [cat, setCat] = useState(''); const [q, setQ] = useState(''); const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ title: '', category: user?.cat || '', theme: '', ends: '۱ هفته', stake: '5' }); const [msg, setMsg] = useState('')
  const list = items.filter(c => c.status === 'active' && (!cat || c.category === cat) && (`${c.title} ${c.theme} ${c.category}`).includes(q))
  const create = e => {
    e.preventDefault(); if (!user) return go('/signup')
    if (!form.category || form.category !== user.cat) { setMsg('دسته‌بندی چالش باید با حوزه اصلی پروفایل شما یکسان باشد.'); return }
    const c = { id: Date.now(), title: form.title, category: form.category, theme: form.theme, status: 'active', stake: Math.max(1, Math.floor(+form.stake) || 5), created: 'امروز', ends: form.ends + ' دیگر', creatorName: user.stage || user.name, participants: [{ id: 'owner', name: user.stage || user.name, stage: user.level, hue: 145, work: null }], votes: 0 }
    const next = [c, ...items]; setItems(next); persist(next); setShowCreate(false); setMsg('چالش شما به فهرست عمومی اضافه شد.'); setForm({ title: '', category: user?.cat || '', theme: '', ends: '۱ هفته' })
  }
  return <section className="page challenges">
    <div className="arena-hero">
      <div className="ah-copy"><Split text="هنر، در میدان رقابت" as="h1" now />
        <p>با هنرمندان هم‌حوزه خودت وارد چالش شو، اثرت را به نمایش بگذار و از جامعه هنری رأی بگیر.</p>
        <div className="row"><Btn kind="lime" onClick={() => user ? setShowCreate(true) : go('/signup')}><Icon n="plus" /> ساخت چالش</Btn><Btn kind="glass" href="#/challenges/mine">پنل چالش‌های من</Btn></div></div>
      <div className="ah-art" aria-hidden="true"><div className="orb o1"><Art seed="c1" /></div><div className="orb o2"><Art seed="c2" /></div><span className="vsbig">VS</span></div>
    </div>
    <div className="filters">
      <label className="fld grow"><span>جست‌وجو</span><input value={q} onChange={e => setQ(e.target.value)} placeholder="عنوان یا موضوع چالش" /></label>
      <label className="fld"><span>حوزه هنری</span><select value={cat} onChange={e => setCat(e.target.value)}><option value="">همه حوزه‌های هنری</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
      <div className="bignum sm"><b><Count to={list.length} /></b><span>چالش فعال</span></div>
    </div>
    <div className="vgrid">{list.map(c => <ChallengeCard key={c.id} c={c} onOpen={id => go('/challenges/' + id)} />)}</div>
    {!list.length && <div className="empty"><MoonPhase p={.1} /><h3>چالشی پیدا نشد</h3><p>فیلترها را تغییر بده یا اولین چالش این حوزه را بساز.</p></div>}
    {msg && <p className="notice" role="status">{msg}</p>}
    {showCreate && <div className="modal" onClick={() => setShowCreate(false)}><form className="sheet wide" onSubmit={create} onClick={e => e.stopPropagation()}>
      <button type="button" className="modal-close" aria-label="بستن" onClick={() => setShowCreate(false)}><Icon n="close" /></button>
      <h2>ساخت چالش هنری</h2><p>در نسخه فعلی، حوزه چالش به حوزه اصلی پروفایل شما محدود است.</p>
      <label className="fld">عنوان چالش<input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="مثلاً روایت یک خاطره" /></label>
      <label className="fld">حوزه هنری<select required value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option value="">انتخاب حوزه</option>{CATEGORIES.map(c => <option key={c} disabled={!!user?.cat && c !== user.cat}>{c}</option>)}</select></label>
      <label className="fld">موضوع و قوانین کوتاه<textarea required rows="3" value={form.theme} onChange={e => setForm({ ...form, theme: e.target.value })} placeholder="شرایط شرکت و نوع اثری که باید ارسال شود" /></label>
      <label className="fld">توکن هر نفر برای چالش<input type="number" min="1" value={form.stake} onChange={e => setForm({ ...form, stake: e.target.value })} /></label>
      <label className="fld">مدت چالش<select value={form.ends} onChange={e => setForm({ ...form, ends: e.target.value })}><option value="۱ هفته">۱ هفته</option><option value="۲ هفته">۲ هفته</option><option value="۳ هفته">۳ هفته</option><option value="۴ هفته">۴ هفته</option></select></label>
      <Btn kind="lime" type="submit">انتشار چالش</Btn></form></div>}
  </section>
}

export function MyChallenges() {
  const { user } = useStore(); const [tab, setTab] = useState('all'); const [requests, setRequests] = useState(() => { try { return JSON.parse(localStorage.getItem('am_requests')) || initialRequests } catch { return initialRequests } }); const [notice, setNotice] = useState(''); const [items, setItems] = useState(read)
  if (!user) return <section className="page center"><div className="empty"><MoonPhase p={.1} /><h1>پنل چالش‌های شما</h1><p>برای مشاهده درخواست‌ها و مدیریت چالش‌ها ابتدا وارد حساب هنری خود شوید.</p><Btn kind="lime" href="#/signup">ساخت پروفایل هنری</Btn></div></section>
  const myName = user.stage || user.name
  const mine = items.filter(c => c.creatorName === myName || c.participants.some(p => p.name === myName))
  const pending = requests.filter(r => r.status === 'pending' && r.category === user.cat && (!r.to || r.to === myName))
  const outgoing = requests.filter(r => r.from === myName)
  const respond = (id, status, e) => {
    const req = requests.find(r => r.id === id); const next = requests.map(r => r.id === id ? { ...r, status } : r); setRequests(next); localStorage.setItem('am_requests', JSON.stringify(next))
    if (status === 'accepted' && req) {
      const joined = { id: Date.now(), title: req.title, category: req.category, theme: req.text, status: 'active', stake: 5, created: 'امروز', ends: '۷ روز دیگر', participants: [{ id: 'invitee', name: myName, stage: user.level, hue: 145, work: null }], votes: 0 }
      const updated = [joined, ...items]; setItems(updated); persist(updated)
      const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 'leaf', 24)
    }
    setNotice(status === 'accepted' ? 'درخواست پذیرفته شد؛ چالش به پنل شما اضافه شد.' : 'درخواست رد شد.')
  }
  const metrics = [['چالش‌های من', mine.length, 'در حال شرکت', '#C9F31D'], ['درخواست‌های دریافتی', pending.length, 'منتظر پاسخ شما', '#FF5A7A'], ['درخواست‌های ارسالی', outgoing.length, 'در انتظار پاسخ هنرمند', '#6F4CFF'], ['آثار ثبت‌شده', mine.filter(c => c.participants.some(p => p.work)).length, 'نمونه‌کارهای ارسالی', '#FFC62B']]
  return <section className="page challenges">
    <Head title="پنل چالش‌های من" desc="درخواست‌ها، رقابت‌های فعال و آثاری که در چالش‌ها ثبت کرده‌ای را از اینجا مدیریت کن." action={<Btn kind="ink" href="#/challenges">دیدن چالش‌ها</Btn>} />
    <div className="metrics">{metrics.map(([t, n, s, c]) => <div key={t} className="metric" style={{ '--c': c }}><b><Count to={n} /></b><span>{t}</span><small>{s}</small></div>)}</div>
    <div className="tabs" role="tablist">{[['all', 'همه موارد'], ['requests', 'درخواست‌ها'], ['active', 'چالش‌های من']].map(([k, t]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'selected' : ''} onClick={() => setTab(k)}>{t}{k === 'requests' && pending.length > 0 && <b>{fa(pending.length)}</b>}</button>)}</div>
    {(tab === 'all' || tab === 'requests') && <section className="blk"><div className="blk-h"><h2>درخواست‌های چالش</h2><span>دعوت هنرمندان هم‌حوزه</span></div>
      {pending.length ? pending.map(r => <article className="req" key={r.id}><div className="req-i"><Icon n="send" /></div><div className="req-c"><div className="row"><b>{r.title}</b><Pill>{r.category}</Pill></div><p>{r.from} شما را به یک چالش دعوت کرده است.</p><small>{r.text}</small></div>
        <div className="req-a"><Btn kind="lime" sm onClick={e => respond(r.id, 'accepted', e)}>پذیرش</Btn><Btn kind="ghost" sm onClick={e => respond(r.id, 'declined', e)}>رد درخواست</Btn></div></article>)
        : <div className="empty-inline"><Icon n="check" /><p>درخواست جدیدی برای شما وجود ندارد.</p></div>}</section>}
    {(tab === 'all' || tab === 'requests') && outgoing.length > 0 && <section className="blk"><div className="blk-h"><h2>درخواست‌های ارسالی</h2><span>پیگیری دعوت‌های شما</span></div>
      {outgoing.map(r => <article className="req" key={r.id}><div className="req-i"><Icon n="send" /></div><div className="req-c"><div className="row"><b>{r.title}</b><Pill>{r.category}</Pill></div><p>مخاطب: {r.to || r.from}</p><small>وضعیت: {r.status === 'pending' ? 'در انتظار پاسخ' : r.status === 'accepted' ? 'پذیرفته‌شده' : 'ردشده'}</small></div></article>)}</section>}
    {(tab === 'all' || tab === 'active') && <section className="blk"><div className="blk-h"><h2>چالش‌هایی که در آن شرکت دارم</h2><span>امکان حضور هم‌زمان در چند چالش</span></div>
      {mine.length ? <div className="vgrid">{mine.map(c => <ChallengeCard key={c.id} c={c} onOpen={id => go('/challenges/' + id)} />)}</div>
        : <div className="empty-inline"><Icon n="trophy" /><p>هنوز در چالشی شرکت نکرده‌اید.</p><a href="#/challenges">مرور چالش‌های فعال <Icon n="arrow" /></a></div>}</section>}
    {notice && <p className="notice" role="status">{notice}</p>}
  </section>
}

export function ChallengeDetail({ id }) {
  const { user } = useStore(); const [items, setItems] = useState(read); const [workTitle, setWorkTitle] = useState(''); const [workDesc, setWorkDesc] = useState(''); const [workKind, setWorkKind] = useState('تصویر'); const [notice, setNotice] = useState('')
  const [voted, setVoted] = useState(() => { try { return JSON.parse(localStorage.getItem('am_votes')) || [] } catch { return [] } })
  const c = items.find(x => String(x.id) === String(id))
  if (!c) return <section className="page"><h1>چالش پیدا نشد</h1><Btn href="#/challenges">بازگشت به چالش‌ها</Btn></section>
  const myName = user?.stage || user?.name; const mine = c.creatorName === myName || c.participants.some(p => p.name === myName)
  const vote = (p, e) => {
    if (!user) { go('/signup'); return }
    if (voted.includes(`${c.id}:${p.id}`)) { setNotice('شما قبلاً به این اثر رأی داده‌اید.'); return }
    if (p.name === myName) { setNotice('نمی‌توانید به اثر خودتان رأی بدهید.'); return }
    const next = items.map(x => x.id !== c.id ? x : { ...x, votes: (x.votes || 0) + 1, participants: x.participants.map(y => y.id === p.id ? { ...y, work: { ...y.work, votes: (y.work?.votes || 0) + 1 } } : y) })
    const nv = [...voted, `${c.id}:${p.id}`]; setItems(next); persist(next); setVoted(nv); localStorage.setItem('am_votes', JSON.stringify(nv))
    const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 'leaf', 30)
    setNotice('رأی شما ثبت شد؛ ممنون از همراهی‌تان!')
  }
  const submit = e => {
    e.preventDefault(); if (!user) { go('/signup'); return }
    if (!mine) { setNotice('برای ارسال اثر باید ابتدا وارد این چالش شوید.'); return }
    const next = items.map(x => x.id !== c.id ? x : { ...x, participants: x.participants.map(p => p.name === myName ? { ...p, work: { title: workTitle, desc: workDesc, kind: workKind, votes: p.work?.votes || 0 } } : p) })
    setItems(next); persist(next); setNotice('نمونه‌کار شما به پنل این چالش اضافه شد.'); setWorkTitle(''); setWorkDesc('')
  }
  const [A, B] = c.participants
  const Entry = ({ p, i }) => <article className={'entry e' + i}>
    <div className="entry-who"><Avatar a={{ name: p.name, id: p.id }} size="lg" /><div><b>{p.name}</b><small>{p.stage || c.category}</small></div></div>
    {p.work ? <>
      <div className="entry-art" data-cursor="رأی بده"><Art seed={c.id + p.id} /><span className="kind"><Icon n={p.work.kind === 'صوت' ? 'music' : p.work.kind === 'متن' ? 'quote' : 'image'} /> {p.work.kind}</span></div>
      <h3>{p.work.title}</h3><p>{p.work.desc}</p>
      <div className="entry-act"><span className="vcount"><Icon n="heart" /> <Count to={p.work.votes || 0} /> رأی</span>
        <Btn kind={i ? 'coral' : 'lime'} sm onClick={e => vote(p, e)} disabled={voted.includes(`${c.id}:${p.id}`)}>{voted.includes(`${c.id}:${p.id}`) ? 'رأی شما ثبت شد' : 'رأی به این اثر'}</Btn></div>
    </> : <div className="entry-wait"><MoonPhase p={.08} /><b>نمونه‌کار هنوز ثبت نشده</b><small>شرکت‌کننده به‌زودی اثر خود را ارسال می‌کند.</small></div>}
  </article>
  return <section className="page detail">
    <a className="back-link" href="#/challenges"><Icon n="arrowR" /> بازگشت به چالش‌ها</a>
    <header className="d-head"><div className="row"><Pill tone="live"><i /> چالش در جریان</Pill><Pill>{c.category}</Pill></div>
      <Split text={c.title} as="h1" now /><p>{c.theme}</p></header>
    <div className="arena-board">
      {A && Entry({ p: A, i: 0 })}
      <div className="center-pot"><div className="coins big"><i /><i /><i /><i /><i /><i /></div><b>{fa((c.stake || 0) * 2)}</b><span>توکن وسط میز</span><small><Icon n="users" /> {fa(c.participants.length)} شرکت‌کننده <Icon n="clock" /> {c.ends}</small></div>
      {B ? Entry({ p: B, i: 1 }) : <article className="entry e1 empty-slot"><MoonPhase p={.05} /><b>جای حریف خالی است</b><small>یک هنرمند هم‌حوزه می‌تواند وارد شود.</small></article>}
    </div>
    <Tug a={A?.work?.votes || 0} b={B?.work?.votes || 0} big />
    <div className="d-grid">
      <div className="clay-box"><h3>ثبت نمونه‌کار</h3><p>اثر مرتبط با موضوع چالش را ثبت کن تا مخاطبان بتوانند آن را ببینند و به آن رأی دهند.</p>
        {mine ? <form onSubmit={submit} className="entry-form">
          <label className="fld">عنوان اثر<input required value={workTitle} onChange={e => setWorkTitle(e.target.value)} placeholder="نام نمونه‌کار" /></label>
          <label className="fld">نوع اثر<select value={workKind} onChange={e => setWorkKind(e.target.value)}><option>تصویر</option><option>متن</option><option>صوت</option><option>ویدئو</option><option>PDF</option></select></label>
          <label className="fld">توضیحات<textarea required rows="3" value={workDesc} onChange={e => setWorkDesc(e.target.value)} placeholder="درباره اثر و ایده‌ات بنویس" /></label>
          <label className="drop"><Icon n="plus" /><b>انتخاب فایل نمونه‌کار</b><small>آپلود واقعی فایل در اتصال بک‌اند فعال می‌شود</small><input type="file" accept="image/*,video/*,audio/*,.pdf,.txt" /></label>
          <Btn kind="lime" type="submit">ثبت / به‌روزرسانی اثر</Btn></form>
          : <div className="join-note"><b>این پنل مخصوص شرکت‌کنندگان است</b><p>برای ورود به چالش، از پنل چالش‌های من درخواست یا دعوت‌نامه معتبر لازم است.</p><Btn kind="ghost" sm href="#/challenges/mine">رفتن به پنل من</Btn></div>}</div>
      <div className="clay-box rules"><h3>قواعد رأی‌دهی</h3><ul><li>هر حساب برای هر اثر یک رأی دارد.</li><li>رأی به اثر خودتان امکان‌پذیر نیست.</li><li>برنده، همه توکن‌های وسط میز را می‌برد.</li><li>مالکیت اثر برای هنرمند محفوظ است.</li></ul></div>
    </div>
    {notice && <div className="notice" role="status">{notice}</div>}
  </section>
}

export { read as readChallenges, persist as saveChallenges }
