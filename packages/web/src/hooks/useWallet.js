/**
 * Wallet Hooks
 * TanStack Query hooks for wallet and payment operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import walletService from '../services/wallet.service';

// Query keys
export const walletKeys = {
    all: ['wallet'],
    balance: () => [...walletKeys.all, 'balance'],
    transactions: (limit) => [...walletKeys.all, 'transactions', limit],
    paymentMethods: () => [...walletKeys.all, 'payment-methods'],
};

/**
 * Hook to fetch wallet balance
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useWalletBalance(options = {}) {
    return useQuery({
        queryKey: walletKeys.balance(),
        queryFn: walletService.getBalance,
        ...options,
    });
}

/**
 * Hook to fetch wallet transactions
 * @param {number} limit - Results limit
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useTransactions(limit = 20, options = {}) {
    return useQuery({
        queryKey: walletKeys.transactions(limit),
        queryFn: () => walletService.getTransactions(limit),
        ...options,
    });
}

/**
 * Hook to fetch payment methods
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function usePaymentMethods(options = {}) {
    return useQuery({
        queryKey: walletKeys.paymentMethods(),
        queryFn: walletService.getPaymentMethods,
        ...options,
    });
}

/**
 * Hook to top up wallet
 * @returns {Object} Mutation result
 */
export function useTopUp() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: walletService.topUp,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: walletKeys.balance() });
            queryClient.invalidateQueries({ queryKey: walletKeys.all });
        },
    });
}

/**
 * Hook to add a payment method
 * @returns {Object} Mutation result
 */
export function useAddPaymentMethod() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: walletService.addPaymentMethod,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: walletKeys.paymentMethods() });
        },
    });
}

/**
 * Hook to remove a payment method
 * @returns {Object} Mutation result
 */
export function useRemovePaymentMethod() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: walletService.removePaymentMethod,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: walletKeys.paymentMethods() });
        },
    });
}
