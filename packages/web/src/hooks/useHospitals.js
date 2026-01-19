/**
 * Hospitals Hooks
 * TanStack Query hooks for hospital operations
 */
import { useQuery } from '@tanstack/react-query';
import hospitalsService from '../services/hospitals.service';

// Query keys
export const hospitalKeys = {
    all: ['hospitals'],
    lists: () => [...hospitalKeys.all, 'list'],
    list: (params) => [...hospitalKeys.lists(), params],
    details: () => [...hospitalKeys.all, 'detail'],
    detail: (id) => [...hospitalKeys.details(), id],
};

/**
 * Hook to fetch hospitals list with filters
 * @param {Object} params - Filter parameters
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useHospitals(params = {}, options = {}) {
    return useQuery({
        queryKey: hospitalKeys.list(params),
        queryFn: () => hospitalsService.list(params),
        ...options,
    });
}

/**
 * Hook to fetch single hospital
 * @param {string} id - Hospital ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useHospital(id, options = {}) {
    return useQuery({
        queryKey: hospitalKeys.detail(id),
        queryFn: () => hospitalsService.getById(id),
        enabled: !!id,
        ...options,
    });
}
