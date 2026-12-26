'use client';
import useApi from '@/components/useApi';
export default function P() {
  const { data, error } = useApi('/requests?status=PAID');
  return <div className="space-y-2"><h1 className="text-2xl font-bold">Waiting for recycling</h1><p className="text-red-700">{error}</p>
    {!data && !error && <p>Loading…</p>}{data?.data.length === 0 && <p>Nothing to process.</p>}
    {data?.data.map(r => <a key={r._id} href={`/operator/requests/${r._id}`} className="block rounded bg-white p-3 shadow">{r.number}: {r.items.map(i => `${i.name} ${i.actual} kg (${i.processing})`).join(', ')}</a>)}</div>;
}
