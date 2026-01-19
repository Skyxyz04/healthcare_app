/**
 * Consultations Hooks
 * TanStack Query hooks for consultation operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import consultationsService from '../services/consultations.service';

// Query keys
export const consultationKeys = {
    all: ['consultations'],
    details: () => [...consultationKeys.all, 'detail'],
    detail: (id) => [...consultationKeys.details(), id],
    messages: (id) => [...consultationKeys.all, 'messages', id],
};

/**
 * Hook to fetch all consultations for current user
 * @param {Object} options - Query options
 * @returns {Object} Query result with consultations list
 */
export function useUserConsultations(options = {}) {
    return useQuery({
        queryKey: consultationKeys.all,
        queryFn: () => consultationsService.getAll(),
        ...options,
    });
}

/**
 * Hook to fetch single consultation
 * @param {string} id - Consultation ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useConsultation(id, options = {}) {
    return useQuery({
        queryKey: consultationKeys.detail(id),
        queryFn: () => consultationsService.getById(id),
        enabled: !!id,
        ...options,
    });
}

/**
 * Hook to fetch consultation messages
 * @param {string} id - Consultation ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useConsultationMessages(id, options = {}) {
    return useQuery({
        queryKey: consultationKeys.messages(id),
        queryFn: () => consultationsService.getMessages(id),
        enabled: !!id,
        refetchInterval: 5000, // Poll every 5 seconds for new messages
        ...options,
    });
}

/**
 * Hook to start a consultation
 * @returns {Object} Mutation result
 */
export function useStartConsultation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: consultationsService.start,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['appointments'] });
        },
    });
}

/**
 * Hook to send a message in consultation
 * @returns {Object} Mutation result
 */
export function useSendMessage() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ consultationId, message }) =>
            consultationsService.sendMessage(consultationId, message),
        onSuccess: (_, { consultationId }) => {
            queryClient.invalidateQueries({
                queryKey: consultationKeys.messages(consultationId)
            });
        },
    });
}

/**
 * Hook to end a consultation
 * @returns {Object} Mutation result
 */
export function useEndConsultation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ consultationId, ...endData }) =>
            consultationsService.end(consultationId, endData),
        onSuccess: (_, { consultationId }) => {
            queryClient.invalidateQueries({
                queryKey: consultationKeys.detail(consultationId)
            });
        },
    });
}
