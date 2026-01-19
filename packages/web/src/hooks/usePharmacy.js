/**
 * Pharmacy Hooks
 * TanStack Query hooks for pharmacy operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import pharmacyService from '../services/pharmacy.service';

// Query keys
export const pharmacyKeys = {
    all: ['pharmacy'],
    products: () => [...pharmacyKeys.all, 'products'],
    productList: (params) => [...pharmacyKeys.products(), params],
    productDetail: (id) => [...pharmacyKeys.products(), 'detail', id],
    categories: () => [...pharmacyKeys.all, 'categories'],
    pharmacies: () => [...pharmacyKeys.all, 'pharmacies'],
    orders: () => [...pharmacyKeys.all, 'orders'],
};

/**
 * Hook to fetch pharmacy products with filters
 * @param {Object} params - Filter parameters
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useProducts(params = {}, options = {}) {
    return useQuery({
        queryKey: pharmacyKeys.productList(params),
        queryFn: () => pharmacyService.listProducts(params),
        ...options,
    });
}

/**
 * Hook to fetch pharmacy product categories
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function usePharmacyCategories(options = {}) {
    return useQuery({
        queryKey: pharmacyKeys.categories(),
        queryFn: pharmacyService.getCategories,
        staleTime: 1000 * 60 * 30, // 30 minutes
        ...options,
    });
}

/**
 * Hook to fetch single product
 * @param {string} id - Product ID
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useProduct(id, options = {}) {
    return useQuery({
        queryKey: pharmacyKeys.productDetail(id),
        queryFn: () => pharmacyService.getProductById(id),
        enabled: !!id,
        ...options,
    });
}

/**
 * Hook to fetch pharmacies list
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function usePharmacies(options = {}) {
    return useQuery({
        queryKey: pharmacyKeys.pharmacies(),
        queryFn: pharmacyService.listPharmacies,
        staleTime: 1000 * 60 * 30, // 30 minutes
        ...options,
    });
}

/**
 * Hook to fetch user's pharmacy orders
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function usePharmacyOrders(options = {}) {
    return useQuery({
        queryKey: pharmacyKeys.orders(),
        queryFn: pharmacyService.getUserOrders,
        ...options,
    });
}

/**
 * Hook to create a pharmacy order
 * @returns {Object} Mutation result
 */
export function useCreatePharmacyOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: pharmacyService.createOrder,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: pharmacyKeys.orders() });
        },
    });
}
