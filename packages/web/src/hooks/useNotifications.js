/**
 * Notifications Hooks
 * TanStack Query hooks for notification operations
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import notificationsService from '../services/notifications.service';

// Query keys
export const notificationKeys = {
    all: ['notifications'],
    list: (params) => [...notificationKeys.all, 'list', params],
    unreadCount: () => [...notificationKeys.all, 'unread-count'],
};

/**
 * Hook to fetch notifications
 * @param {Object} params - Filter parameters
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useNotifications(params = {}, options = {}) {
    return useQuery({
        queryKey: notificationKeys.list(params),
        queryFn: () => notificationsService.getAll(params),
        ...options,
    });
}

/**
 * Hook to fetch unread notification count
 * @param {Object} options - Query options
 * @returns {Object} Query result
 */
export function useUnreadCount(options = {}) {
    return useQuery({
        queryKey: notificationKeys.unreadCount(),
        queryFn: notificationsService.getUnreadCount,
        refetchInterval: 30000, // Poll every 30 seconds
        ...options,
    });
}

/**
 * Hook to mark a notification as read
 * @returns {Object} Mutation result
 */
export function useMarkAsRead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: notificationsService.markAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });
        },
    });
}

/**
 * Hook to mark all notifications as read
 * @returns {Object} Mutation result
 */
export function useMarkAllAsRead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: notificationsService.markAllAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });
        },
    });
}
