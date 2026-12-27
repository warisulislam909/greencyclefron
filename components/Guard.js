'use client';
import { useEffect } from 'react';
import { authClient } from '@/lib/client';
const home = { CUSTOMER: '/dashboard', OPERATOR: '/operator/dashboard', ADMIN: '/admin/dashboard' };
export default function Guard({ role, links, children }) {
  const { data, isPending } = authClient.useSession();
  useEffect(() => {
    if (isPending) return;
    if (!data) location.href = '/login';
    else if (data.user.role !== role) location.href = location.pathname === '/dashboard' ? home[data.user.role] : '/access-denied';
  }, [data, isPending, role]);
  if (data?.user.role !== role) return <p>Loading…</p>;
  return <>
    <nav className="mb-6 flex flex-wrap items-center gap-1 rounded-2xl bg-white p-2 shadow">
      {links.map(([h, t]) => (
        <a key={h} href={h} className={`rounded-full px-4 py-2 text-sm font-medium ${location.pathname === h ? 'bg-emerald-800 text-white' : 'text-emerald-900 hover:bg-emerald-100'}`}>{t}</a>
      ))}
      <a className="ml-auto cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
        onClick={() => authClient.signOut().then(() => location.href = '/')}>Logout</a>
    </nav>
    {children}
  </>;
}


