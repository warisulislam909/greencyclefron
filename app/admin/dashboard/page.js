'use client';
import useApi from '@/components/useApi';
import { Bars, Donut } from '@/components/Charts';
export default function P() {
  const { data: d, error } = useApi('/stats');
  if (!d) return <p>{error || 'Loading…'}</p>;
  const sum = (a, k) => a.reduce((s, x) => s + (x[k] || 0), 0);
  const n = s => d.status.find(x => x._id === s)?.count || 0;
  const cards = { Customers: d.customers, Operators: d.operators, Requests: sum(d.status, 'count'), Pending: n('REQUESTED'), Scheduled: n('SCHEDULED'), Completed: n('COMPLETED'), 'Collected (kg)': sum(d.category, 'collected'), 'Recycled (kg)': sum(d.category, 'recycled'), 'Revenue (৳)': sum(d.revenue, 'total') };
  return <div className="space-y-4"><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{Object.entries(cards).map(([k, v]) => <div key={k} className="rounded-xl bg-white p-4 shadow"><p>{k}</p><p className="text-2xl font-bold">{v}</p></div>)}</div>
    <Bars title="Monthly collection requests" data={d.monthly} keys={['total']} />
    <Bars title="Monthly revenue" data={[...d.revenue].sort((a, b) => a._id.localeCompare(b._id))} keys={['total']} />
    <Donut title="Waste category distribution (kg)" data={d.category} k="collected" />
    <Bars title="Recycled vs non-recycled (kg)" data={d.category} keys={['recycled', 'other']} />
    <Bars title="Requests by area" data={d.area} keys={['total']} />
    <Bars title="Recycling center performance (kg)" data={d.center} keys={['recycled', 'other']} />
    <Donut title="Request status distribution" data={d.status} k="count" /></div>;
}
