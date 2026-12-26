'use client';
import useApi from '@/components/useApi';
export default function P() {
  const { data, error } = useApi('/notifications');
  return <div className="space-y-2"><h1 className="text-2xl font-bold">Notifications</h1><p className="text-red-700">{error}</p>
    {!data && !error && <p>Loading…</p>}{data?.length === 0 && <p>No notifications yet.</p>}
    {data?.map(n => <div key={n._id} className="rounded bg-white p-3 shadow"><p>{n.message}</p><p className="text-sm">{new Date(n.createdAt).toLocaleString()}</p></div>)}</div>;
}
