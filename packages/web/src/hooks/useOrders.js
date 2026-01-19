/**
 * Orders Hooks
 * TanStack Query hooks for medicine orders
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import ordersService from '../services/orders.service';

export const orderKeys = {
    all: ['orders'],
    detail: (id) => ['orders', id],
};

// Get user's order history
export function useOrders() {
    return useQuery({
        queryKey: orderKeys.all,
        queryFn: () => ordersService.getOrders(),
    });
}

// Get single order
export function useOrder(id) {
    return useQuery({
        queryKey: orderKeys.detail(id),
        queryFn: () => ordersService.getOrderById(id),
        enabled: !!id,
    });
}

// Create new order
export function useCreateOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => ordersService.createOrder(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all });
        },
    });
}
