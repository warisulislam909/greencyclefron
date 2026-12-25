'use client';
import { useState } from 'react';
import useApi from '@/components/useApi';
export default function P() {
  const [page, setPage] = useState(1);
  const { data, error } = useApi('/requests?page=' + page);
  return <><h1 className="mb-3 text-2xl font-bold">Assigned requests ({data?.total ?? '…'})</h1><p className="text-red-700">{error}</p>
    {data?.data.map(r => <a key={r._id} href={`/operator/requests/${r._id}`} className="mb-2 block rounded border bg-white p-3">{r.number}, {r.customerName}: {r.status}<br />{r.address}, {r.preferredDate?.slice(0, 10)}<br />{r.items.map(i => `${i.name} ${i.estimated}kg`).join(', ')}</a>)}
    <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>{' '}<button disabled={!data || page * 10 >= data.total} onClick={() => setPage(page + 1)}>Next</button></>;
}
