'use client';
import useApi from '@/components/useApi';
export default function P() {
  const { data: d, error } = useApi('/stats');
  if (!d) return <p>{error || 'Loading…'}</p>;
  const sum = (a, k) => a.reduce((s, x) => s + (x[k] || 0), 0);
  const n = s => d.status.find(x => x._id === s)?.count || 0;
  const cards = { Customers: d.customers, Operators: d.operators, Requests: sum(d.status, 'count'), Pending: n('REQUESTED'), Scheduled: n('SCHEDULED'), Completed: n('COMPLETED'), 'Collected (kg)': sum(d.category, 'collected'), 'Recycled (kg)': sum(d.category, 'recycled'), 'Revenue (৳)': sum(d.revenue, 'total') };
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{Object.entries(cards).map(([k, v]) => <div key={k} className="rounded border bg-white p-4"><p>{k}</p><p className="text-2xl font-bold">{v}</p></div>)}</div>;
}
