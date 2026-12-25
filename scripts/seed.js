import { auth, db } from '../lib/auth.js';
const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
await auth.api.signUpEmail({ body: { name: 'Admin', email, password } });
await db.collection('user').updateOne({ email: email.toLowerCase() }, { $set: { role: 'ADMIN' } });
console.log('Admin created'); process.exit();
