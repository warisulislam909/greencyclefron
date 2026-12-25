'use client';
import { useParams } from 'next/navigation';
import useApi from '@/components/useApi';
import { api } from '@/lib/client';

export default function Operator() {
  const { id } = useParams();
  const path = '/admin/operators/' + id;
  const { data: o, error, run } = useApi(path);
  if (!o) return <p>{error || 'Loading...'}</p>;

  const save = e => {
    e.preventDefault();
    run(path, Object.fromEntries(new FormData(e.target)), 'PATCH');
  };
  const remove = () => confirm('Delete this operator? One with records is only deactivated.')
    && api(path, undefined, 'DELETE').then(() => location.href = '/admin/operators').catch(e => alert(e.message));
  const done = o.requests.filter(r => r.status === 'COMPLETED').length;
  const kg = o.requests.reduce((s, r) => s + r.items.reduce((a, i) => a + (i.actual || 0), 0), 0);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{o.name}</h1>
      <p className="text-red-700">{error}</p>
      <p>{o.email}, {o.active ? 'active' : 'inactive'}</p>
      <p>Assigned: {o.requests.length}, Completed: {done}, Collected: {kg} kg</p>
      <form onSubmit={save} className="space-y-2">
        <input name="name" defaultValue={o.name} required />
        <input name="phone" defaultValue={o.phone} required />
        <button>Save changes</button>
      </form>
      <button onClick={() => run(path, { active: !o.active }, 'PATCH')}>{o.active ? 'Deactivate' : 'Activate'}</button>{' '}
      <button onClick={remove}>Delete</button>
      <h2 className="font-bold">Assigned requests</h2>
      {o.requests.map(r => <p key={r._id} className="rounded bg-white p-2 shadow">{r.number}: {r.status}, {r.customerName}</p>)}
    </div>
  );
}