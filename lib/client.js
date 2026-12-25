import { createAuthClient } from 'better-auth/react';
export const authClient = createAuthClient();
export async function api(path, body, method = body ? 'POST' : 'GET') {
  const t = await fetch('/api/auth/token');
  const { token } = t.ok ? await t.json() : {};
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, { method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) }, body: body && JSON.stringify(body) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
