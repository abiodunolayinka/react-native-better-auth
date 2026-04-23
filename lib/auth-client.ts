import { expoClient } from '@better-auth/expo/client';
import { createAuthClient } from 'better-auth/react';
import Constants from 'expo-constants';
import * as SecureStore from 'expo-secure-store';

function getBaseURL() {
  const envBaseURL = process.env.EXPO_PUBLIC_AUTH_BASE_URL;
  if (envBaseURL) {
    return envBaseURL;
  }

  // In Expo dev, derive host from the URL serving the JS bundle.
  const hostUri =
    Constants.expoConfig?.hostUri ??
    Constants.expoGoConfig?.debuggerHost ??
    null;

  if (hostUri) {
    const host = hostUri.split(':')[0];
    return `http://${host}:8081`;
  }

  return 'http://localhost:8081';
}

export const authClient = createAuthClient({
  baseURL: getBaseURL(),
  plugins: [
    expoClient({
      scheme: 'reactnativeauth',
      storagePrefix: 'reactnativeauth',
      storage: SecureStore,
    }),
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;
