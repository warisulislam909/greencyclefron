import { MongoClient } from 'mongodb';
export const dynamic = 'force-dynamic';
export async function GET() {
  const uri = process.env.MONGODB_URI || '';
  const info = { hasUri: !!uri, startsOk: uri.startsWith('mongodb'), host: uri.split('@')[1]?.split('/')[0], hasSecret: !!process.env.BETTER_AUTH_SECRET, authUrl: process.env.BETTER_AUTH_URL };
  try {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    await client.db().command({ ping: 1 });
    info.users = await client.db().collection('user').countDocuments();
    await client.close();
  } catch (e) { info.error = `${e.name}: ${e.message}`.replace(/\/\/[^@\s]+@/g, '//***@'); }
  return Response.json(info);
}
