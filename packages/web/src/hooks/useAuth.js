/**
 * Auth Hook
 * Wraps Better Auth client for React usage
 */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSession, signIn, signUp, signOut } from '../lib/auth-client';

/**
 * Hook for authentication state and methods
 * @returns {Object} Auth state and methods
 */
export function useAuth() {
    const { data: session, isPending, error } = useSession();

    return {
        session,
        user: session?.user ?? null,
        isAuthenticated: !!session?.user,
        isLoading: isPending,
        error,
    };
}

/**
 * Hook for sign in mutation
 * @returns {Object} Sign in mutation
 */
export function useSignIn() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ email, password }) => {
            const result = await signIn.email({
                email,
                password,
            });
            return result;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['session'] });
        },
    });
}

/**
 * Hook for sign up mutation
 * @returns {Object} Sign up mutation
 */
export function useSignUp() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ email, password, name }) => {
            const result = await signUp.email({
                email,
                password,
                name,
            });
            return result;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['session'] });
        },
    });
}

/**
 * Hook for sign out mutation
 * @returns {Object} Sign out mutation
 */
export function useSignOut() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            await signOut();
        },
        onSuccess: () => {
            queryClient.clear();
        },
    });
}

export default useAuth;
