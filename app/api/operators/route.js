import { auth, db } from '@/lib/auth';
export async function POST(req) {
  const s = await auth.api.getSession({ headers: req.headers });
  if (s?.user.role !== 'ADMIN') return Response.json({ message: 'Access denied' }, { status: 403 });
  const { name, email, phone, password } = await req.json();
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email || '') || !/^\+?[0-9]{11,14}$/.test(phone || '') || (password || '').length < 8)
    return Response.json({ message: 'Check name, email, phone and password' }, { status: 400 });
  const { user } = await auth.api.signUpEmail({ body: { name, email, phone, password } });
  await db.collection('user').updateOne({ email: user.email }, { $set: { role: 'OPERATOR' } });
  return Response.json({ ok: true }, { status: 201 });
}
