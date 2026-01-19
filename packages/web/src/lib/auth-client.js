/**
 * Better Auth React Client
 * Client-side authentication configuration
 */
import { createAuthClient } from 'better-auth/react';

const AUTH_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:3001';

export const authClient = createAuthClient({
    baseURL: AUTH_BASE_URL,
});

// Export commonly used auth methods
export const {
    signIn,
    signUp,
    signOut,
    useSession,
    getSession,
} = authClient;

export default authClient;
