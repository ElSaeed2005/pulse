// Deterministic mock data (seeded) so the demo looks the same on every load.
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647 }
const r = rng(42)
export const customers = ['Sara Nabil','Omar Hassan','Layla Ahmed','Youssef Adel','Nour Khaled','Karim Samir','Mona Tarek','Ali Mostafa','Hana Walid','Ziad Fathy','Dina Ashraf','Tamer Saad','Rana Mahmoud','Hossam Eid','Salma Gamal','Mahmoud Reda','Farida Ayman','Amr Zaki']
const statuses = ['Paid', 'Paid', 'Paid', 'Pending', 'Refunded', 'Failed']
const plans = ['Starter', 'Pro', 'Business']
export const orders = Array.from({ length: 48 }, (_, i) => ({
  id: 'ORD-' + (4821 - i), customer: customers[i % customers.length], plan: plans[Math.floor(r() * 3)],
  amount: Math.round(20 + r() * 480), status: statuses[Math.floor(r() * statuses.length)],
  date: new Date(Date.UTC(2026, 10, 29 - Math.floor(i / 2))).toISOString().slice(0, 10),
}))
export function series(days) {
  const rr = rng(days * 7)
  let base = 3200
  return Array.from({ length: days }, (_, i) => { base += (rr() - .42) * 380; return { day: i, revenue: Math.max(1500, Math.round(base)), users: Math.round(base / 11 + rr() * 60) } })
}
export const channels = [{ name: 'Organic', value: 42, color: '#7c5cff' }, { name: 'Paid ads', value: 27, color: '#22d3ee' }, { name: 'Referral', value: 19, color: '#34d399' }, { name: 'Social', value: 12, color: '#f59e0b' }]
export const activity = [
  { who: 'Sara Nabil', what: 'upgraded to Business', t: '2m ago' }, { who: 'Omar Hassan', what: 'requested a refund', t: '14m ago' },
  { who: 'Layla Ahmed', what: 'started a Pro trial', t: '38m ago' }, { who: 'Youssef Adel', what: 'paid invoice ORD-4817', t: '1h ago' }, { who: 'Nour Khaled', what: 'left a 5 star review', t: '2h ago' },
]
