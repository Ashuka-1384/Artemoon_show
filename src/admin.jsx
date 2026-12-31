import { useEffect, useRef, useState } from 'react'
import { useStore, go } from './store.jsx'
import { phoneKey } from './data.js'
import { Btn, Icon } from './ui.jsx'
import { Split, MoonPhase, fa } from './fx.jsx'
import { readChallenges, saveChallenges } from './challenges.jsx'

const Head = ({ t, d }) => <header className="page-head"><div><Split text={t} as="h1" now /><p>{d}</p></div></header>
const Gate = ({ title, text, to, label }) => <section className="page center"><div className="empty"><MoonPhase p={.1} /><h1>{title}</h1><p>{text}</p><Btn kind="lime" href={to}>{label}</Btn></div></section>
const Field = ({ label, ...p }) => <label className="fld">{label}<input required {...p} /></label>

export function Login() {
  const { accounts, setUser } = useStore(); const [phone, setPhone] = useState(''); const [pass, setPass] = useState(''); const [err, setErr] = useState('')
  const submit = e => {
    e.preventDefault()
    const a = accounts.find(x => x.phone === phoneKey(phone) && x.pass === pass && !x.deleted)
    if (!a) return setErr('شماره موبایل یا رمز عبور درست نیست.')
    if (!a.active) return setErr('این حساب غیرفعال شده است. برای پیگیری با مدیریت تماس بگیرید.')
    let p; try { p = JSON.parse(localStorage.getItem('am_profile_' + a.phone)) } catch {}
    setUser(p || { name: a.name, phone: a.phone, cat: '', city: 'ایران', level: '', path: '', bio: '', skills: '', goals: [] })
    go(a.role === 'user' ? '/profile' : '/admin')
  }
  return <section className="page login">
    <div><Split text="خوش برگشتی" as="h1" now /><p>با شماره موبایل و رمز عبور وارد شو.</p></div>
    <form className="sheet" onSubmit={submit}>
      <Field label="شماره موبایل" type="tel" dir="ltr" value={phone} onChange={e => setPhone(e.target.value)} />
      <Field label="رمز عبور" type="password" dir="ltr" value={pass} onChange={e => setPass(e.target.value)} />
      {err && <p className="err" role="alert">{err}</p>}
      <Btn kind="lime" type="submit">ورود</Btn><a className="alt" href="#/signup">حساب نداری؟ پروفایل بساز</a>
    </form>
  </section>
}

function Thread({ phone, side }) {
  const { msgs, send } = useStore(); const [text, setText] = useState(''); const end = useRef(null)
  const list = msgs.filter(m => m.phone === phone)
  useEffect(() => { const box = end.current?.parentElement; if (box) box.scrollTop = box.scrollHeight }, [list.length, phone])
  const submit = e => { e.preventDefault(); if (!text.trim()) return; send(phone, side, text.trim()); setText('') }
  return <div className="chat">
    <div className="chat-log" aria-live="polite">
      {!list.length && <p className="chat-empty">هنوز پیامی نیست. سؤال یا مشکلت را همین‌جا بنویس.</p>}
      {list.map(m => <div key={m.id} className={'bub ' + (m.from === side ? 'mine' : '')}><p>{m.text}</p><small>{m.from === 'staff' ? 'پشتیبانی آرتمون، ' : ''}{m.at}</small></div>)}
      <i ref={end} />
    </div>
    <form className="chat-in" onSubmit={submit}><input value={text} onChange={e => setText(e.target.value)} placeholder="پیام خود را بنویسید…" aria-label="متن پیام" /><button aria-label="ارسال پیام"><Icon n="send" /></button></form>
  </div>
}

export function Support() {
  const { me, staff } = useStore()
  if (!me) return <Gate title="پشتیبانی آرتمون" text="برای گفت‌وگو با پشتیبانی وارد حساب خود شوید." to="#/login" label="ورود" />
  if (staff) return <Gate title="صندوق پیام‌ها" text="پیام‌های کاربران را از پنل مدیریت پاسخ دهید." to="#/admin" label="رفتن به پنل" />
  const topics = ['خرید توکن انجام نشد', 'چالش و رأی‌گیری', 'ویرایش پروفایل']
  return <section className="page"><Head t="پشتیبانی" d="پیامت را بفرست؛ پاسخ تیم آرتمون در همین گفت‌وگو نمایش داده می‌شود." /><Quick topics={topics} phone={me.phone} /><Thread phone={me.phone} side="user" /></section>
}
function Quick({ topics, phone }) {
  const { send } = useStore()
  return <div className="chips quick">{topics.map(t => <button key={t} onClick={() => send(phone, 'user', t)}>{t}</button>)}</div>
}

export function Admin() {
  const { me, staff, accounts, setAccounts, msgs, news, setNews } = useStore()
  const [tab, setTab] = useState('msgs'); const [sel, setSel] = useState(''); const [ch, setCh] = useState(readChallenges); const [ask, setAsk] = useState(null)
  const [nf, setNf] = useState({ title: '', body: '' }); const [af, setAf] = useState({ name: '', phone: '', pass: '' }); const [note, setNote] = useState('')
  if (!staff) return <Gate title="دسترسی محدود" text="این بخش فقط برای مالک و ادمین‌هاست." to="#/login" label="ورود مدیر" />
  const owner = me.role === 'owner'; const users = accounts.filter(a => !a.deleted)
  const patch = (phone, v) => setAccounts(l => l.map(a => a.phone === phone ? { ...a, ...v } : a))
  const threads = [...new Set(msgs.slice().reverse().map(m => m.phone))].filter(p => users.some(u => u.phone === p))
  const waiting = threads.filter(p => msgs.filter(m => m.phone === p).at(-1).from === 'user')
  const addAdmin = e => {
    e.preventDefault(); const phone = phoneKey(af.phone); const old = accounts.find(a => a.phone === phone)
    if (phone.length !== 11) return setNote('شماره موبایل باید ۱۱ رقم باشد.')
    if (old && old.role !== 'user') return setNote('این شماره همین حالا دسترسی مدیریت دارد.')
    if (old?.deleted) return setNote('این حساب حذف شده است.')
    if (old) patch(phone, { role: 'admin', pass: old.pass || af.pass })
    else setAccounts(l => [...l, { phone, name: af.name, pass: af.pass, role: 'admin', active: true }])
    setNote(old?.pass ? 'حساب موجود ادمین شد؛ رمز قبلی آن تغییر نکرد.' : 'ادمین اضافه شد.'); setAf({ name: '', phone: '', pass: '' })
  }
  const publish = e => { e.preventDefault(); setNews(l => [{ id: Date.now(), ...nf, at: new Date().toLocaleDateString('fa-IR') }, ...l]); setNf({ title: '', body: '' }) }
  const tabs = [['msgs', 'پیام‌ها', waiting.length], ['users', 'کاربران'], ['ch', 'چالش‌ها'], ['news', 'اطلاعیه']]
  return <section className="page admin">
    <Head t="پنل مدیریت" d={`${me.name}، ${owner ? 'مالک' : 'ادمین'} آرتمون`} />
    <div className="tabs" role="tablist">{tabs.map(([k, t, n]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'selected' : ''} onClick={() => setTab(k)}>{t}{n > 0 && <b>{fa(n)}</b>}</button>)}</div>
    {tab === 'msgs' && (threads.length ? <div className="inbox">
      <ul>{threads.map(p => <li key={p}><button className={sel === p ? 'on' : ''} onClick={() => setSel(p)}><b>{users.find(u => u.phone === p).name}</b><small>{msgs.filter(m => m.phone === p).at(-1).text}</small>{waiting.includes(p) && <i aria-label="منتظر پاسخ" />}</button></li>)}</ul>
      {threads.includes(sel) ? <Thread key={sel} phone={sel} side="staff" /> : <div className="empty-inline">یک گفت‌وگو را انتخاب کنید.</div>}
    </div> : <div className="empty-inline">هنوز پیامی از کاربران نرسیده است.</div>)}
    {tab === 'users' && <>
      <form className="adm-form" onSubmit={addAdmin}>
        <Field label="نام ادمین" value={af.name} onChange={e => setAf({ ...af, name: e.target.value })} />
        <Field label="شماره موبایل" type="tel" value={af.phone} onChange={e => setAf({ ...af, phone: e.target.value })} />
        <Field label="رمز عبور" type="password" minLength={6} value={af.pass} onChange={e => setAf({ ...af, pass: e.target.value })} />
        <Btn kind="ink" type="submit">افزودن ادمین</Btn>
      </form>
      {note && <p className="adm-note" role="status">{note}</p>}
      <ul className="adm-list">{users.map(u => {
        const can = u.role !== 'owner' && u.phone !== me.phone && (owner || u.role === 'user')
        return <li key={u.phone} className={u.active ? '' : 'off'}><div><b>{u.name}</b><small dir="ltr">{u.phone}</small></div>
          <span className={'pill ' + (u.role !== 'user' ? 'live' : '')}>{!u.active ? 'غیرفعال' : u.role === 'owner' ? 'مالک' : u.role === 'admin' ? 'ادمین' : 'کاربر'}</span>
          <div className="row">
            {u.role === 'user' && u.pass && u.active && <Btn sm kind="ghost" onClick={() => patch(u.phone, { role: 'admin' })}>ادمین کردن</Btn>}
            {owner && u.role === 'admin' && <Btn sm kind="ghost" onClick={() => patch(u.phone, { role: 'user' })}>لغو ادمینی</Btn>}
            {can && <Btn sm kind={u.active ? 'ghost' : 'lime'} onClick={() => patch(u.phone, { active: !u.active })}>{u.active ? 'غیرفعال کردن' : 'فعال کردن'}</Btn>}
            {owner && can && <Btn sm kind="coral" onClick={() => setAsk({ text: `حساب «${u.name}» حذف شود؟`, run: () => patch(u.phone, { deleted: true, role: 'user', pass: null }) })}>حذف</Btn>}
          </div></li>
      })}</ul></>}
    {tab === 'ch' && (ch.length ? <ul className="adm-list">{ch.map(c => <li key={c.id}><div><b>{c.title}</b><small>{c.participants.map(p => p.name).join('، ')}</small></div><span className="pill">{c.category}</span>
      <Btn sm kind="coral" onClick={() => setAsk({ text: `چالش «${c.title}» حذف شود؟`, run: () => { const next = ch.filter(x => x.id !== c.id); setCh(next); saveChallenges(next) } })}>حذف چالش</Btn></li>)}</ul> : <div className="empty-inline">چالشی در فهرست نیست.</div>)}
    {tab === 'news' && <div className="news-adm">
      <form className="sheet" onSubmit={publish}>
        <Field label="عنوان اطلاعیه" maxLength={80} value={nf.title} onChange={e => setNf({ ...nf, title: e.target.value })} />
        <label className="fld">توضیحات<textarea required rows="4" value={nf.body} onChange={e => setNf({ ...nf, body: e.target.value })} /></label>
        <Btn kind="lime" type="submit">انتشار اطلاعیه</Btn>
      </form>
      <ul className="adm-list">{news.map(n => <li key={n.id}><div><b>{n.title}</b><small>{n.at}</small></div><Btn sm kind="ghost" onClick={() => setNews(l => l.filter(x => x.id !== n.id))}>برداشتن</Btn></li>)}</ul>
    </div>}
    {ask && <div className="modal" onClick={() => setAsk(null)}><div className="sheet" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}><h3>{ask.text}</h3><p>این کار برگشت‌پذیر نیست.</p><div className="row"><Btn kind="coral" onClick={() => { ask.run(); setAsk(null) }}>حذف</Btn><Btn kind="ghost" onClick={() => setAsk(null)}>انصراف</Btn></div></div></div>}
  </section>
}

export function News() {
  const { news } = useStore()
  if (!news.length) return null
  return <section className="news" aria-label="اطلاعیه‌ها"><h2>اطلاعیه</h2><div>{news.map(n => <article key={n.id}><h3>{n.title}</h3><p>{n.body}</p><small>{n.at}</small></article>)}</div></section>
}
