'use client';
import { useState } from 'react';
import useApi from '@/components/useApi';
import { Bars, Donut } from '@/components/Charts';
function Summary() {
  const { data: d } = useApi('/stats');
  if (!d) return <p>Loading…</p>;
  const n = (...s) => d.status.filter(x => s.includes(x._id)).reduce((a, x) => a + x.count, 0);
  const cards = { Assigned: d.status.reduce((a, x) => a + x.count, 0), New: n('APPROVED'), Scheduled: n('SCHEDULED'), Collected: n('COLLECTED', 'AWAITING_PAYMENT', 'PAID'), Completed: n('COMPLETED'), 'Waste (kg)': d.category.reduce((a, x) => a + (x.collected || 0), 0) };
  return <div className="mb-4 space-y-3"><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{Object.entries(cards).map(([k, v]) => <div key={k} className="rounded-xl bg-white p-3 shadow"><p>{k}</p><p className="text-2xl font-bold">{v}</p></div>)}</div>
    <Bars title="Monthly collection requests" data={d.monthly} keys={['total']} /><Donut title="Waste categories (kg)" data={d.category} k="collected" /></div>;
}
export default function P() {
  const [page, setPage] = useState(1), [q, setQ] = useState({ search: '', status: '', sort: 'newest' });
  const set = k => e => { setPage(1); setQ({ ...q, [k]: e.target.value }); };
  const { data, error } = useApi('/requests?' + new URLSearchParams({ ...q, page }));
  return <><Summary /><h1 className="mb-3 text-2xl font-bold">Assigned requests ({data?.total ?? '…'})</h1><p className="text-red-700">{error}</p>
    <div className="mb-3 grid gap-2 sm:grid-cols-3"><input placeholder="Request number or customer" onChange={set('search')} /><select onChange={set('status')}><option value="">All statuses</option>{['APPROVED','SCHEDULED','AWAITING_PAYMENT','PAID','COMPLETED','CANCELLED'].map(s => <option key={s}>{s}</option>)}</select><select onChange={set('sort')}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></div>
    {data?.data.map(r => <a key={r._id} href={`/operator/requests/${r._id}`} className="mb-2 block rounded border bg-white p-3">{r.number}, {r.customerName}: {r.status}<br />{r.address}, {r.preferredDate?.slice(0, 10)}<br />{r.items.map(i => `${i.name} ${i.estimated}kg`).join(', ')}</a>)}
    <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>{' '}<button disabled={!data || page * 10 >= data.total} onClick={() => setPage(page + 1)}>Next</button></>;
}
