'use client';
import { useState } from 'react';
import useApi from '@/components/useApi';
const all = 'REQUESTED APPROVED REJECTED SCHEDULED COLLECTED AWAITING_PAYMENT PAID COMPLETED CANCELLED'.split(' ');
export default function Requests() {
  const [q, setQ] = useState({ search: '', status: '', sort: 'newest', page: 1 });
  const { data, error } = useApi('/requests?' + new URLSearchParams(q));
  const set = k => e => setQ({ ...q, page: 1, [k]: e.target.value });
  return <div className="space-y-3"><h1 className="text-2xl font-bold">My requests</h1><p className="text-red-700">{error}</p>
    <div className="grid gap-2 sm:grid-cols-3"><input placeholder="Search request number" onChange={set('search')} />
      <select onChange={set('status')}><option value="">All statuses</option>{all.map(s => <option key={s}>{s}</option>)}</select>
      <select onChange={set('sort')}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></div>
    {!data && !error && <p>Loading...</p>}{data?.data.length === 0 && <p>No requests found.</p>}
    {data?.data.map(r => <a key={r._id} href={`/dashboard/requests/${r._id}`} className="block rounded bg-white p-3 shadow">
      <b>{r.number}</b> <span className="rounded bg-emerald-200 px-2">{r.status}</span> {r.paymentStatus}, Tk {r.finalFee ?? r.estimatedFee}, {r.createdAt.slice(0, 10)}</a>)}
    <button disabled={q.page === 1} onClick={() => setQ({ ...q, page: q.page - 1 })}>Previous</button>{' '}
    <button disabled={!data || q.page * 10 >= data.total} onClick={() => setQ({ ...q, page: q.page + 1 })}>Next</button></div>;
}
