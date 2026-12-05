// Replace each body with fetch() once the backend exists.
import { orders, series, channels, activity } from '../data/mock.js'
const wait = (ms = 500) => new Promise(r => setTimeout(r, ms))

export async function getOverview(days) {            // GET /api/overview?range=30
  await wait()
  const s = series(days)
  const half = Math.floor(days / 2)
  const sum = (a, k) => a.reduce((t, x) => t + x[k], 0)
  const cur = sum(s.slice(half), 'revenue'), prev = sum(s.slice(0, half), 'revenue')
  const curU = sum(s.slice(half), 'users'), prevU = sum(s.slice(0, half), 'users')
  return {
    series: s, channels, activity,
    kpis: [
      { key: 'revenue', label: 'Revenue', value: sum(s, 'revenue'), prefix: '$', delta: (cur - prev) / prev * 100, spark: s.map(x => x.revenue) },
      { key: 'users', label: 'Active users', value: sum(s, 'users'), delta: (curU - prevU) / prevU * 100, spark: s.map(x => x.users) },
      { key: 'orders', label: 'Orders', value: Math.round(sum(s, 'revenue') / 118), delta: 6.4, spark: s.map(x => x.revenue / 118) },
      { key: 'conv', label: 'Conversion', value: 3.8, suffix: '%', decimals: 1, delta: -0.6, spark: s.map((x, i) => 3 + Math.sin(i / 3) + i / days) },
    ],
  }
}
export async function getOrders() { await wait(350); return orders }   // GET /api/orders
export async function refundOrder(id) { await wait(500); return { id, status: 'Refunded' } } // POST /api/orders/:id/refund
