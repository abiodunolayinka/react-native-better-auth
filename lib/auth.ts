import { expo } from '@better-auth/expo';
import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import type { BetterAuthOptions } from 'better-auth';

import { mongoClient, mongoDb } from '@/lib/db';

const explicitTransactions = process.env.BETTER_AUTH_MONGO_TRANSACTIONS;
const transactionsEnabled =
  explicitTransactions != null
    ? explicitTransactions === 'true'
    : process.env.MONGODB_URI?.startsWith('mongodb+srv://') ?? false;

const baseURL =
  process.env.BETTER_AUTH_URL ??
  process.env.EXPO_PUBLIC_AUTH_BASE_URL ??
  'http://localhost:8081';

export const authConfig = {
  // For this tutorial phase, keep config minimal and focused on wiring.
  baseURL,
  database: mongodbAdapter(mongoDb, {
    client: mongoClient,
    // Auto-enable for Atlas URIs; disable for local standalone Mongo unless overridden.
    transaction: transactionsEnabled,
  }),
  plugins: [expo()],
  emailAndPassword: {
    enabled: true,
  },
  trustedOrigins: ['reactnativeauth://'],
} satisfies BetterAuthOptions;

export const auth = betterAuth(authConfig);
