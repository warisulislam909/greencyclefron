'use client';
import { authClient } from '@/lib/client';
const home = { CUSTOMER: '/dashboard', OPERATOR: '/operator/dashboard', ADMIN: '/admin/dashboard' };
export default function Navbar() {
  const { data } = authClient.useSession();
  const u = data?.user;
  return <nav className="flex flex-wrap items-center gap-4 bg-emerald-900 p-4 text-white">
    <a href="/" className="mr-auto font-bold">♻️ GreenCycle</a>
    <a href="/">Home</a><a href="/about">About Us</a><a href="/services">Services</a><a href="/waste-categories">Categories</a>
    {!u ? <><a href="/login">Login</a><a href="/login?register=1">Register</a></> : <>
      <a href={home[u.role]}>Dashboard</a><a href="/notifications" aria-label="Notifications">🔔</a>
      <details className="relative"><summary className="cursor-pointer">{u.image ? <img src={u.image} alt="" className="mr-1 inline h-6 w-6 rounded-full" /> : '👤 '}{u.name}</summary>
        <div className="absolute right-0 z-10 mt-2 w-40 rounded bg-white p-2 text-emerald-950 shadow">
          <a className="block p-1" href={u.role === 'CUSTOMER' ? '/dashboard/profile' : u.role === 'OPERATOR' ? '/operator/profile' : '/admin/profile'}>Profile</a>
          <button className="mt-1 w-full" onClick={() => authClient.signOut().then(() => location.href = '/')}>Logout</button></div></details></>}
  </nav>;
}
