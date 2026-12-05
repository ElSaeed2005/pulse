import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const fmt = n => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : Math.round(n)

export function Sparkline({ data, color }) {
  const w = 120, h = 36, min = Math.min(...data), max = Math.max(...data)
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 3 - ((v - min) / (max - min || 1)) * (h - 6)}`).join(' ')
  return <svg viewBox={`0 0 ${w} ${h}`} className="spark"><motion.polyline key={pts} points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} /></svg>
}

export function AreaChart({ data }) {
  const [hover, setHover] = useState(null)
  const W = 720, H = 280, P = { l: 44, r: 16, t: 16, b: 28 }
  const { path, area, pts, ticks, max } = useMemo(() => {
    const max = Math.ceil(Math.max(...data.map(d => d.revenue)) / 1000) * 1000, min = 0
    const x = i => P.l + (i / (data.length - 1)) * (W - P.l - P.r)
    const y = v => P.t + (1 - (v - min) / (max - min)) * (H - P.t - P.b)
    const pts = data.map((d, i) => [x(i), y(d.revenue)])
    let path = `M${pts[0][0]},${pts[0][1]}`
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2; path += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}` }
    const area = `${path} L${pts.at(-1)[0]},${H - P.b} L${pts[0][0]},${H - P.b}Z`
    return { path, area, pts, ticks: [0, .25, .5, .75, 1].map(t => ({ v: max * t, y: y(max * t) })), max }
  }, [data])
  function move(e) {
    const r = e.currentTarget.getBoundingClientRect(), px = ((e.clientX - r.left) / r.width) * W
    setHover(Math.max(0, Math.min(data.length - 1, Math.round(((px - P.l) / (W - P.l - P.r)) * (data.length - 1)))))
  }
  return (
    <div className="chart-wrap"><svg viewBox={`0 0 ${W} ${H}`} onMouseMove={move} onMouseLeave={() => setHover(null)} role="img" aria-label="Revenue over time">
      <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--acc)" stopOpacity=".35" /><stop offset="1" stopColor="var(--acc)" stopOpacity="0" /></linearGradient></defs>
      {ticks.map(t => <g key={t.v}><line x1={P.l} x2={W - P.r} y1={t.y} y2={t.y} className="grid-l" /><text x={P.l - 8} y={t.y + 4} textAnchor="end" className="axis">${fmt(t.v)}</text></g>)}
      <motion.path key={'a' + data.length + data[0].revenue} d={area} fill="url(#ag)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5, duration: .8 }} />
      <motion.path key={'l' + data.length + data[0].revenue} d={path} fill="none" stroke="var(--acc)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
      {hover != null && <g><line x1={pts[hover][0]} x2={pts[hover][0]} y1={P.t} y2={H - P.b} className="cross" /><circle cx={pts[hover][0]} cy={pts[hover][1]} r="6" fill="var(--acc)" stroke="var(--panel)" strokeWidth="3" /></g>}
    </svg>
      {hover != null && <div className="tip" style={{ left: `${(pts[hover][0] / W) * 100}%`, top: `${(pts[hover][1] / H) * 100}%` }}><b>${data[hover].revenue.toLocaleString()}</b><span>Day {hover + 1}</span></div>}
    </div>
  )
}

export function Donut({ items }) {
  const total = items.reduce((s, i) => s + i.value, 0), R = 70, C = 2 * Math.PI * R
  let off = 0
  return (
    <div className="donut"><svg viewBox="0 0 200 200"><g transform="rotate(-90 100 100)">
      {items.map((it, i) => { const len = (it.value / total) * C, el = <motion.circle key={it.name} cx="100" cy="100" r={R} fill="none" stroke={it.color} strokeWidth="24" strokeDasharray={`${len - 3} ${C}`} strokeDashoffset={-off} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * .15, duration: .6 }} />; off += len; return el })}
    </g><text x="100" y="98" textAnchor="middle" className="d-num">{total}%</text><text x="100" y="118" textAnchor="middle" className="axis">tracked</text></svg>
      <ul>{items.map(i => <li key={i.name}><i style={{ background: i.color }} />{i.name}<b>{i.value}%</b></li>)}</ul></div>
  )
}

export function Bars({ data }) {
  const slice = data.slice(-7), max = Math.max(...slice.map(d => d.users)), min = Math.min(...slice.map(d => d.users)) * .6
  return <div className="bars">{slice.map((d, i) => <div key={i} className="bar-col"><motion.div className="bar" initial={{ height: 0 }} animate={{ height: `${((d.users - min) / (max - min)) * 100}%` }} transition={{ delay: i * .06, duration: .7, ease: [.2, .7, .2, 1] }} title={`${d.users} users`} /><span>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span></div>)}</div>
}
