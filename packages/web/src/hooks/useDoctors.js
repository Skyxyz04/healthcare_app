/**
 * Doctors Hooks
 * TanStack Query hooks for doctor operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import doctorsService from '../services/doctors.service';

// Query keys
export const doctorKeys = {
    all: ['doctors'],
    lists: () => [...doctorKeys.all, 'list'],
    list: (params) => [...doctorKeys.lists(), params],
    details: () => [...doctorKeys.all, 'detail'],
    detail: (id) => [...doctorKeys.details(), id],
};

/**
 * Hook to fetch doctors list with filters
 * @param {Object} params - Filter parameters
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useDoctors(params = {}, options = {}) {
    return useQuery({
        queryKey: doctorKeys.list(params),
        queryFn: () => doctorsService.list(params),
        ...options,
    });
}

/**
 * Hook to fetch single doctor
 * @param {string} id - Doctor ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useDoctor(id, options = {}) {
    return useQuery({
        queryKey: doctorKeys.detail(id),
        queryFn: () => doctorsService.getById(id),
        enabled: !!id,
        ...options,
    });
}

/**
 * Hook to add a doctor review
 * @returns {Object} Mutation result
 */
export function useAddDoctorReview() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ doctorId, ...reviewData }) =>
            doctorsService.addReview(doctorId, reviewData),
        onSuccess: (_, { doctorId }) => {
            queryClient.invalidateQueries({ queryKey: doctorKeys.detail(doctorId) });
            queryClient.invalidateQueries({ queryKey: doctorKeys.lists() });
        },
    });
}
