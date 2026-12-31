import { createContext, useContext, useEffect, useState } from 'react'
import { ARTISTS, OWNER, phoneKey } from './data.js'
const seedAcc = [{ phone: OWNER.phone, pass: OWNER.pass, name: 'مالک آرتمون', role: 'owner', active: true }, ...ARTISTS.map(a => ({ phone: phoneKey(a.phone), name: a.name, role: 'user', active: true }))]
const Ctx = createContext()
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => load('am_user', null))
  const [tokens, setTokens] = useState(() => load('am_tokens', 0))
  const [unlocked, setUnlocked] = useState(() => load('am_unlocked', []))
  const [accounts, setAccounts] = useState(() => load('am_accounts', seedAcc))
  const [msgs, setMsgs] = useState(() => load('am_msgs', []))
  const [news, setNews] = useState(() => load('am_news', []))
  useEffect(() => { try { localStorage.setItem('am_accounts', JSON.stringify(accounts)); localStorage.setItem('am_msgs', JSON.stringify(msgs)); localStorage.setItem('am_news', JSON.stringify(news)) } catch {} }, [accounts, msgs, news])
  const me = user && accounts.find(a => a.phone === phoneKey(user.phone))
  const staff = !!me && me.role !== 'user'
  const hidden = name => accounts.some(a => a.name === name && (!a.active || a.deleted))
  useEffect(() => {
    if (!user) return
    if (!me) setAccounts(l => [...l, { phone: phoneKey(user.phone), name: user.name, pass: user.pass, role: 'user', active: true }])
    else if (!me.active || me.deleted) setUser(null)
  }, [user, me])
  const send = (phone, from, text) => setMsgs(l => [...l, { id: Date.now(), phone, from, text, at: new Date().toLocaleString('fa-IR', { dateStyle: 'short', timeStyle: 'short' }) }])
  useEffect(() => { try { localStorage.setItem('am_user', JSON.stringify(user)); localStorage.setItem('am_tokens', JSON.stringify(tokens)); localStorage.setItem('am_unlocked', JSON.stringify(unlocked)) } catch {} }, [user, tokens, unlocked])
  const unlock = (id, cost) => { if (unlocked.includes(id)) return; setTokens(t => t - cost); setUnlocked(u => [...u, id]) }
  return <Ctx.Provider value={{ user, setUser, tokens, setTokens, unlocked, unlock, accounts, setAccounts, msgs, send, news, setNews, me, staff, hidden }}>{children}</Ctx.Provider>
}
export const useStore = () => useContext(Ctx)
export const go = p => { location.hash = p }
