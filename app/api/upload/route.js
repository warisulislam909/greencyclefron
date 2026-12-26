import { createHash } from 'crypto';
import { auth } from '@/lib/auth';
export async function POST(req) {
  const fail = (message, status = 400) => Response.json({ message }, { status });
  if (!await auth.api.getSession({ headers: req.headers })) return fail('Please log in', 401);
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
  if (!cloud || !key || !secret) return fail('Image upload is not set up', 500);
  const file = (await req.formData()).get('file');
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file?.type) || file.size > 2e6) return fail('Use a JPG, PNG or WEBP image under 2 MB');
  const timestamp = Math.floor(Date.now() / 1000);
  const body = new FormData();
  body.set('file', file); body.set('api_key', key); body.set('timestamp', timestamp);
  body.set('signature', createHash('sha1').update(`timestamp=${timestamp}${secret}`).digest('hex'));
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body });
  const data = await res.json();
  return res.ok ? Response.json({ url: data.secure_url }) : fail('Upload failed', 502);
}
