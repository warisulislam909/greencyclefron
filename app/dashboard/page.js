'use client';
import useApi from '@/components/useApi';
export default function Overview() {
  const { data: d, error } = useApi('/my-stats');
  if (!d) return <p>{error || 'Loading...'}</p>;
  const n = s => d.status.find(x => x._id === s)?.count || 0;
  const cards = [['Total requests', d.status.reduce((a, x) => a + x.count, 0)], ['Pending', n('REQUESTED')], ['Scheduled', n('SCHEDULED')], ['Completed', n('COMPLETED')], ['Waste collected (kg)', d.collected], ['Amount paid (Tk)', d.paid]];
  return <div className="space-y-6">
    <h1 className="text-2xl font-bold">Dashboard</h1>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{cards.map(([k, v]) => <div key={k} className="rounded-xl bg-white p-4 shadow"><p>{k}</p><p className="text-2xl font-bold">{v}</p></div>)}</div>
    <section><h2 className="mb-2 font-bold">Status overview</h2>
      {d.status.length === 0 && <p>No data yet.</p>}
      {d.status.map(x => <p key={x._id}>{x._id}: {x.count}</p>)}</section>
    <section><h2 className="mb-2 font-bold">Recent requests</h2>
      {d.recent.length === 0 && <p>No requests yet. <a className="underline" href="/dashboard/request-pickup">Request a pickup</a></p>}
      {d.recent.map(r => <a key={r._id} href={`/dashboard/requests/${r._id}`} className="mb-2 block rounded bg-white p-3 shadow">{r.number}: {r.status}, {r.createdAt.slice(0, 10)}</a>)}</section>
  </div>;
}

