import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const PAGE = 8
export default function OrdersTable({ orders, onRefund }) {
  const [q, setQ] = useState(''), [status, setStatus] = useState('All'), [sort, setSort] = useState({ k: 'date', dir: -1 }), [page, setPage] = useState(0)
  const rows = useMemo(() => {
    let l = orders.filter(o => (status === 'All' || o.status === status) && (o.customer + o.id).toLowerCase().includes(q.toLowerCase()))
    return [...l].sort((a, b) => (a[sort.k] > b[sort.k] ? 1 : -1) * sort.dir)
  }, [orders, q, status, sort])
  const pages = Math.max(1, Math.ceil(rows.length / PAGE)), cur = Math.min(page, pages - 1), view = rows.slice(cur * PAGE, cur * PAGE + PAGE)
  const th = (k, label) => <th onClick={() => setSort(s => ({ k, dir: s.k === k ? -s.dir : 1 }))} className="sortable">{label}{sort.k === k ? (sort.dir > 0 ? ' ↑' : ' ↓') : ''}</th>
  return (
    <div className="panel table-panel">
      <div className="t-head"><h3>Recent orders</h3>
        <div className="t-tools"><input placeholder="Search customer or ID" value={q} onChange={e => { setQ(e.target.value); setPage(0) }} />
          <select value={status} onChange={e => { setStatus(e.target.value); setPage(0) }}>{['All', 'Paid', 'Pending', 'Refunded', 'Failed'].map(s => <option key={s}>{s}</option>)}</select></div></div>
      <div className="scroll"><table><thead><tr>{th('id', 'Order')}{th('customer', 'Customer')}{th('plan', 'Plan')}{th('date', 'Date')}{th('amount', 'Amount')}{th('status', 'Status')}<th /></tr></thead>
        <tbody><AnimatePresence mode="popLayout" initial={false}>{view.map(o => (
          <motion.tr key={o.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <td className="mono">{o.id}</td><td><span className="av">{o.customer[0]}</span>{o.customer}</td><td>{o.plan}</td><td>{o.date}</td><td>${o.amount}</td>
            <td><span className={`pill ${o.status.toLowerCase()}`}>{o.status}</span></td>
            <td>{o.status === 'Paid' && <button className="link" onClick={() => onRefund(o.id)}>Refund</button>}</td></motion.tr>))}</AnimatePresence></tbody></table>
        {view.length === 0 && <p className="none">No orders match.</p>}</div>
      <div className="pager"><span>{rows.length} orders</span><div><button disabled={cur === 0} onClick={() => setPage(cur - 1)}>Prev</button><span> {cur + 1} / {pages} </span><button disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}>Next</button></div></div>
    </div>
  )
}
