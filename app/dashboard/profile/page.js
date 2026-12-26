'use client';
import { useState } from 'react';
import ImageField from '@/components/ImageField';
import { authClient } from '@/lib/client';

export default function Profile() {
  const { data, isPending, refetch } = authClient.useSession();
  const [msg, setMsg] = useState('');
  if (isPending || !data) return <p>Loading...</p>;
  const u = data.user;

  async function save(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (!d.name.trim()) return setMsg('Name is required');
    if (!/^\+?[0-9]{11,14}$/.test(d.phone)) return setMsg('Enter a valid phone number');
    const r = await authClient.updateUser({ name: d.name.trim(), phone: d.phone, image: d.image || null });
    setMsg(r.error ? r.error.message : 'Profile updated');
    await refetch?.();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My profile</h1>
      <div className="rounded-xl bg-white p-4 shadow">
        {u.image && <img src={u.image} alt="Profile" className="h-20 w-20 rounded-full object-cover" />}
        <p className="font-bold">{u.name}</p>
        <p>{u.email}</p>
        <p>{u.role}</p>
      </div>
      <form onSubmit={save} className="space-y-2">
        <label className="block">Full name<input name="name" defaultValue={u.name} required /></label>
        <label className="block">Phone<input name="phone" defaultValue={u.phone || ''} required /></label>
        <label className="block">Profile image link (optional)<ImageField name="image" defaultValue={u.image || ''} /></label>
        <button>Save changes</button>
        <p role="status">{msg}</p>
      </form>
    </div>
  );
}