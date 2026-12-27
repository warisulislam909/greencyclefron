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
  return <><div className="dash-menu">{links.map(([h, t]) => <a key={h} href={h} aria-current={location.pathname === h ? "page" : undefined}>{t}</a>)}
    <a className="cursor-pointer" onClick={() => authClient.signOut().then(() => location.href = '/')}>Logout</a></div>{children}</>;
}



