'use client';
import useApi from '@/components/useApi';
export default function Payments() {
  const { data, error } = useApi('/payments');
  return <div className="space-y-3"><h1 className="text-2xl font-bold">Payment history</h1><p className="text-red-700">{error}</p>
    {!data && !error && <p>Loading...</p>}{data?.length === 0 && <p>No payments yet.</p>}
    {data?.map(p => <div key={p._id} className="rounded bg-white p-3 shadow">
      <p><b>{p.number}</b>: Tk {p.amount}, {p.method}, {p.createdAt.slice(0, 10)} <span className="rounded bg-emerald-200 px-2">{p.status}</span></p>
      <p className="break-all text-sm">Transaction ID: {p.transactionId}</p>
      <details><summary className="cursor-pointer underline">View Details</summary>
        <p>Paid at: {new Date(p.createdAt).toLocaleString()}</p>
        <a className="underline" href={`/dashboard/requests/${p.requestId}`}>Open collection request</a></details>
    </div>)}</div>;
}
