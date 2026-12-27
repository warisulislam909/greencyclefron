'use client';
import { useEffect, useState } from 'react';
import { authClient } from '@/lib/client';
export default function Login() {
  const [signup, setSignup] = useState(false), [error, setError] = useState('');
  useEffect(() => { const q = new URLSearchParams(location.search); setSignup(q.has('register')); if (q.get('error')) setError('Google login failed: ' + q.get('error')); }, []);
  async function submit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (signup && !/^\+?[0-9]{11,14}$/.test(d.phone)) return setError('Enter a valid phone number');
    const r = signup ? await authClient.signUp.email(d) : await authClient.signIn.email(d);
    if (r.error) return setError(r.error.message);
    location.href = '/dashboard';
  }
  return <form onSubmit={submit} className="mx-auto max-w-sm space-y-3">
    <h1 className="text-2xl font-bold">{signup ? 'Create account' : 'Log in'}</h1>
    {signup && <><input name="name" placeholder="Full name" required /><input name="phone" placeholder="Phone number" required /></>}
    <input name="email" type="email" placeholder="Email" required />
    <input name="password" type="password" placeholder="Password" minLength={8} required />
    <p className="text-red-700">{error}</p>
    <button>{signup ? 'Register' : 'Log in'}</button>{' '}
    <button type="button" onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: '/dashboard', errorCallbackURL: '/login' })}>Continue with Google</button>
    <p><a className="cursor-pointer underline" onClick={() => setSignup(!signup)}>{signup ? 'I have an account' : 'Create an account'}</a></p>
  </form>;
}

