'use client';
import { useState } from 'react';
import useApi from '@/components/useApi';
export default function P() {
  const { data, error } = useApi('/admin/operators');
  const [search, setSearch] = useState(''), [page, setPage] = useState(1);
  const found = data?.filter(o => `${o.name} ${o.email}`.toLowerCase().includes(search.toLowerCase())) || [];
  async function add(e) {
    e.preventDefault(); const form = e.target;
    const res = await fetch('/api/operators', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    if (res.ok) location.reload(); else alert('Could not create operator. The email may already be in use.');
  }
  return <><h1 className="text-2xl font-bold">Operators</h1><p className="text-red-700">{error}</p>
    <form onSubmit={add} className="my-3 grid gap-2"><input name="name" placeholder="Full name" required /><input name="email" type="email" placeholder="Email" required /><input name="phone" placeholder="Phone" required /><input name="password" type="password" minLength={8} placeholder="Temporary password" required /><button>Create operator</button></form>
    <input placeholder="Search name or email" onChange={e => { setSearch(e.target.value); setPage(1); }} />
    {found.slice((page - 1) * 5, page * 5).map(o => <a key={o._id} href={`/admin/operators/${o._id}`} className="mb-2 block rounded bg-white p-3 shadow underline">{o.name}, {o.email}, {o.phone} ({o.active === false ? 'inactive' : 'active'})</a>)}<button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>{' '}<button disabled={page * 5 >= found.length} onClick={() => setPage(page + 1)}>Next</button></>;
}
