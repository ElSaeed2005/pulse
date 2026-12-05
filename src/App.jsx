import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { getOverview, getOrders, refundOrder } from './api/dashApi.js'
import Kpi from './components/Kpi.jsx'
import OrdersTable from './components/OrdersTable.jsx'
import { AreaChart, Bars, Donut } from './components/Charts.jsx'

const nav = [['◧', 'Overview'], ['◔', 'Analytics'], ['▤', 'Orders'], ['◉', 'Customers'], ['⚙', 'Settings']]

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('pulse-theme') || 'dark')
  const [days, setDays] = useState(30)
  const [data, setData] = useState(null)
  const [orders, setOrders] = useState([])
  const [active, setActive] = useState('Overview')
  const [menu, setMenu] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('pulse-theme', theme) }, [theme])
  useEffect(() => { setData(null); getOverview(days).then(setData) }, [days])
  useEffect(() => { getOrders().then(setOrders) }, [])

  async function refund(id) {
    const r = await refundOrder(id)
    setOrders(o => o.map(x => x.id === id ? { ...x, status: r.status } : x))
    setToast(`${id} refunded`); setTimeout(() => setToast(null), 2000)
  }
  const total = data?.series.reduce((s, d) => s + d.revenue, 0)

  return (
    <div className="shell">
      <aside className={menu ? 'side open' : 'side'}>
        <div className="brand"><span className="dot" />PULSE</div>
        <nav>{nav.map(([ic, n]) => <button key={n} className={n === active ? 'on' : ''} onClick={() => { setActive(n); setMenu(false) }}>{n === active && <motion.i layoutId="nav" className="nav-bg" />}<span>{ic}</span><em>{n}</em></button>)}</nav>
        <div className="upgrade"><b>Pro plan</b><p>12 of 15 seats used</p><div className="meter"><motion.i initial={{ width: 0 }} animate={{ width: '80%' }} transition={{ duration: 1.2, delay: .4 }} /></div></div>
      </aside>
      <main>
        <header className="top">
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
          <div><h1>{active}</h1><p>Welcome back, Mohamed. Here is how the business is doing.</p></div>
          <div className="top-r">
            <div className="seg">{[7, 30, 90].map(d => <button key={d} className={d === days ? 'on' : ''} onClick={() => setDays(d)}>{d === days && <motion.i layoutId="seg" className="seg-bg" />}<span>{d}d</span></button>)}</div>
            <button className="theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? '☀' : '☾'}</button>
            <span className="me">M</span>
          </div>
        </header>

        <section className="kpis">{data ? data.kpis.map((k, i) => <Kpi key={k.key + days} k={k} i={i} />) : Array(4).fill(0).map((_, i) => <div key={i} className="panel skel" />)}</section>

        <section className="row2">
          <div className="panel"><div className="p-head"><div><h3>Revenue</h3><p className="sub">{total ? `$${total.toLocaleString()} in the last ${days} days` : 'Loading…'}</p></div></div>
            {data ? <AreaChart data={data.series} /> : <div className="skel tall" />}</div>
          <div className="panel"><div className="p-head"><h3>Traffic sources</h3></div>{data ? <Donut items={data.channels} /> : <div className="skel tall" />}</div>
        </section>

        <section className="row3">
          <div className="panel"><div className="p-head"><h3>Users, last 7 days</h3></div>{data ? <Bars data={data.series} /> : <div className="skel tall" />}</div>
          <div className="panel"><div className="p-head"><h3>Activity</h3></div>
            <ul className="feed">{data?.activity.map((a, i) => <motion.li key={a.who} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3 + i * .08 }}><span className="av">{a.who[0]}</span><p><b>{a.who}</b> {a.what}</p><em>{a.t}</em></motion.li>)}</ul></div>
        </section>

        <OrdersTable orders={orders} onRefund={refund} />
      </main>
      <AnimatePresence>{toast && <motion.div className="toast" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>{toast}</motion.div>}</AnimatePresence>
    </div>
  )
}
