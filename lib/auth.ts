import { expo } from '@better-auth/expo';
import { betterAuth } from 'better-auth';

export const auth = betterAuth({
  // For this tutorial phase, keep config minimal and focused on wiring.
  plugins: [expo()],
  emailAndPassword: {
    enabled: true,
  },
  trustedOrigins: ['reactnativeauth://'],
});
