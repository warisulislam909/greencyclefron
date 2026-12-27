import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { jwt } from 'better-auth/plugins';
import { MongoClient } from 'mongodb';
export const db = new MongoClient(process.env.MONGODB_URI).db();
export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true },
  socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } },
  user: { additionalFields: {
    phone: { type: 'string', required: false },
    role: { type: 'string', defaultValue: 'CUSTOMER', input: false },
    active: { type: 'boolean', defaultValue: true, input: false } } },
  account: { accountLinking: { enabled: true, trustedProviders: ['google'] } },
  plugins: [jwt()]
});

