/**
 * Profile Hooks
 * TanStack Query hooks for user profile management
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import usersService from '../services/users.service';

// Query keys
export const profileKeys = {
    all: ['profile'],
    detail: () => [...profileKeys.all, 'detail'],
    allergies: () => [...profileKeys.all, 'allergies'],
};

// Admin query keys
export const userKeys = {
    all: ['users'],
    lists: () => [...userKeys.all, 'list'],
    list: (params) => [...userKeys.lists(), params],
    details: () => [...userKeys.all, 'detail'],
    detail: (id) => [...userKeys.details(), id],
};

// ============================================
// Admin Hooks
// ============================================

/**
 * Hook to fetch all users (admin)
 * @param {Object} params - Filter parameters
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useUsers(params = {}, options = {}) {
    return useQuery({
        queryKey: userKeys.list(params),
        queryFn: () => usersService.listAll(params),
        ...options,
    });
}

/**
 * Hook to fetch single user by ID (admin)
 * @param {string} id - User ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useUser(id, options = {}) {
    return useQuery({
        queryKey: userKeys.detail(id),
        queryFn: () => usersService.getById(id),
        enabled: !!id,
        ...options,
    });
}

// ============================================
// Current User Hooks
// ============================================

/**
 * Hook to fetch user profile
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useProfile(options = {}) {
    return useQuery({
        queryKey: profileKeys.detail(),
        queryFn: usersService.getProfile,
        ...options,
    });
}

/**
 * Hook to update user profile
 * @returns {Object} Mutation result
 */
export function useUpdateProfile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: usersService.updateProfile,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: profileKeys.detail() });
        },
    });
}

/**
 * Hook to fetch user allergies
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useAllergies(options = {}) {
    return useQuery({
        queryKey: profileKeys.allergies(),
        queryFn: usersService.getAllergies,
        ...options,
    });
}

/**
 * Hook to add an allergy
 * @returns {Object} Mutation result
 */
export function useAddAllergy() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: usersService.addAllergy,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: profileKeys.allergies() });
        },
    });
}

/**
 * Hook to remove an allergy
 * @returns {Object} Mutation result
 */
export function useRemoveAllergy() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: usersService.removeAllergy,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: profileKeys.allergies() });
        },
    });
}
