'use client';
import { useState } from 'react';
import useApi from '@/components/useApi';
const all = 'REQUESTED APPROVED REJECTED SCHEDULED COLLECTED AWAITING_PAYMENT PAID COMPLETED CANCELLED'.split(' ');
export default function P() {
  const [q, setQ] = useState({ search: '', status: '', paymentStatus: '', sort: 'newest', page: 1 });
  const { data, error, run } = useApi('/requests?' + new URLSearchParams(q));
  const ops = useApi('/admin/operators').data;
  const filter = k => e => setQ({ ...q, page: 1, [k]: e.target.value });
  return <><h1 className="text-2xl font-bold">Collection requests</h1><p className="text-red-700">{error}</p>
    <div className="my-3 grid gap-2 sm:grid-cols-3"><select onChange={filter('sort')}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select><input placeholder="Request number or customer" onChange={filter('search')} />
      <select onChange={filter('status')}><option value="">All statuses</option>{all.map(s => <option key={s}>{s}</option>)}</select>
      <select onChange={filter('paymentStatus')}><option value="">All payments</option>{['UNPAID','PENDING','PAID','FAILED'].map(s => <option key={s}>{s}</option>)}</select></div>
    {data?.data.map(r => <div key={r._id} className="mb-2 rounded border bg-white p-3">
      <p><a className="link font-bold" href={`/admin/requests/${r._id}`}>{r.number}</a>, {r.customerName}: {r.status}, {r.paymentStatus}</p><p>{r.address}: {r.items.map(i => `${i.name} ${i.estimated}kg`).join(', ')}</p>
      {['REQUESTED','APPROVED','SCHEDULED'].includes(r.status) && <div className="mt-2 flex flex-wrap gap-2">
        <select className="!w-auto" value="" onChange={e => run(`/requests/${r._id}/assign`, { operatorId: e.target.value })}><option value="">Approve and assign…</option>{ops?.filter(o => o.active !== false).map(o => <option key={o._id} value={o._id}>{o.name}</option>)}</select>
        <button onClick={() => { const reason = prompt('Rejection reason'); if (reason) run(`/requests/${r._id}/reject`, { reason }); }}>Reject</button></div>}</div>)}
    <button disabled={q.page === 1} onClick={() => setQ({ ...q, page: q.page - 1 })}>Previous</button>{' '}
    <button disabled={!data || q.page * 10 >= data.total} onClick={() => setQ({ ...q, page: q.page + 1 })}>Next</button></>;
}
