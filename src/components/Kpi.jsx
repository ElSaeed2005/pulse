import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkline } from './Charts.jsx'

function useCount(target, ms = 1100) {
  const [v, setV] = useState(0), from = useRef(0)
  useEffect(() => {
    const s = performance.now(), a = from.current; let raf
    const tick = t => { const p = Math.min(1, (t - s) / ms), e = 1 - Math.pow(1 - p, 3); setV(a + (target - a) * e); if (p < 1) raf = requestAnimationFrame(tick); else from.current = target }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return v
}

export default function Kpi({ k, i }) {
  const v = useCount(k.value), up = k.delta >= 0
  const text = k.decimals ? v.toFixed(k.decimals) : Math.round(v).toLocaleString()
  return (
    <motion.div className="panel kpi" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .08, duration: .5 }} whileHover={{ y: -4 }}>
      <p>{k.label}</p><h3>{k.prefix}{text}{k.suffix}</h3>
      <div className="kpi-foot"><span className={up ? 'delta up' : 'delta down'}>{up ? '▲' : '▼'} {Math.abs(k.delta).toFixed(1)}%</span><Sparkline data={k.spark} color={up ? 'var(--ok)' : 'var(--bad)'} /></div>
    </motion.div>
  )
}
