import { MongoClient } from 'mongodb';
const client = new MongoClient(process.env.MONGODB_URI);
const users = client.db().collection('user');
const email = process.argv[2].trim().toLowerCase();
const r = await users.updateOne({ email }, { $set: { role: 'ADMIN' } });
console.log(r.matchedCount ? 'Now ADMIN: ' + email : 'No account with this email');
console.log(await users.find({}, { projection: { _id: 0, email: 1, role: 1 } }).toArray());
await client.close();
