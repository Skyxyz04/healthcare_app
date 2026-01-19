/**
 * Appointments Hooks
 * TanStack Query hooks for appointment operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import appointmentsService from '../services/appointments.service';

// Query keys
export const appointmentKeys = {
    all: ['appointments'],
    lists: () => [...appointmentKeys.all, 'list'],
    list: () => [...appointmentKeys.lists()],
    details: () => [...appointmentKeys.all, 'detail'],
    detail: (id) => [...appointmentKeys.details(), id],
};

/**
 * Hook to fetch user's appointments
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useAppointments(options = {}) {
    return useQuery({
        queryKey: appointmentKeys.list(),
        queryFn: appointmentsService.getAll,
        ...options,
    });
}

/**
 * Hook to fetch single appointment
 * @param {string} id - Appointment ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useAppointment(id, options = {}) {
    return useQuery({
        queryKey: appointmentKeys.detail(id),
        queryFn: () => appointmentsService.getById(id),
        enabled: !!id,
        ...options,
    });
}

/**
 * Hook to create an appointment
 * @returns {Object} Mutation result
 */
export function useCreateAppointment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: appointmentsService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: appointmentKeys.lists() });
        },
    });
}

/**
 * Hook to update appointment status
 * @returns {Object} Mutation result
 */
export function useUpdateAppointmentStatus() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, status }) => appointmentsService.updateStatus(id, status),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: appointmentKeys.detail(id) });
            queryClient.invalidateQueries({ queryKey: appointmentKeys.lists() });
        },
    });
}

/**
 * Hook to cancel an appointment
 * @returns {Object} Mutation result
 */
export function useCancelAppointment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: appointmentsService.cancel,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: appointmentKeys.lists() });
        },
    });
}
