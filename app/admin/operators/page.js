'use client';
import useApi from '@/components/useApi';
export default function P() {
  const { data, error, run } = useApi('/admin/operators');
  async function add(e) {
    e.preventDefault(); const form = e.target;
    const res = await fetch('/api/operators', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    if (res.ok) location.reload(); else alert('Could not create operator. The email may already be in use.');
  }
  return <><h1 className="text-2xl font-bold">Operators</h1><p className="text-red-700">{error}</p>
    <form onSubmit={add} className="my-3 grid gap-2"><input name="name" placeholder="Full name" required /><input name="email" type="email" placeholder="Email" required /><input name="phone" placeholder="Phone" required /><input name="password" type="password" minLength={8} placeholder="Temporary password" required /><button>Create operator</button></form>
    {data?.map(o => <a key={o._id} href={`/admin/operators/${o._id}`} className="mb-2 block rounded bg-white p-3 shadow underline">{o.name}, {o.email}, {o.phone} ({o.active === false ? 'inactive' : 'active'})</a>)}</>;
}
