/**
 * Lab Hooks
 * TanStack Query hooks for lab test operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import labService from '../services/lab.service';

// Query keys
export const labKeys = {
    all: ['lab'],
    tests: () => [...labKeys.all, 'tests'],
    testList: (params) => [...labKeys.tests(), params],
    testDetail: (id) => [...labKeys.tests(), 'detail', id],
    categories: () => [...labKeys.all, 'categories'],
    bookings: () => [...labKeys.all, 'bookings'],
};

/**
 * Hook to fetch lab tests with filters
 * @param {Object} params - Filter parameters
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useLabTests(params = {}, options = {}) {
    return useQuery({
        queryKey: labKeys.testList(params),
        queryFn: () => labService.listTests(params),
        ...options,
    });
}

/**
 * Hook to fetch lab test categories
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useLabCategories(options = {}) {
    return useQuery({
        queryKey: labKeys.categories(),
        queryFn: labService.getCategories,
        staleTime: 1000 * 60 * 30, // 30 minutes - categories don't change often
        ...options,
    });
}

/**
 * Hook to fetch single lab test
 * @param {string} id - Test ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useLabTest(id, options = {}) {
    return useQuery({
        queryKey: labKeys.testDetail(id),
        queryFn: () => labService.getTestById(id),
        enabled: !!id,
        ...options,
    });
}

/**
 * Hook to fetch user's lab bookings
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useLabBookings(options = {}) {
    return useQuery({
        queryKey: labKeys.bookings(),
        queryFn: labService.getUserBookings,
        ...options,
    });
}

/**
 * Hook to create a lab booking
 * @returns {Object} Mutation result
 */
export function useCreateLabBooking() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: labService.createBooking,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: labKeys.bookings() });
        },
    });
}
