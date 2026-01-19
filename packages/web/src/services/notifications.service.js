/**
 * Notifications API Service
 * Handles all notification related API calls
 */
import apiClient from '../lib/api';

/**
 * Get all notifications
 * @param {Object} params - Filter parameters
 * @param {string} [params.type] - Filter by type
 * @param {number} [params.limit=50] - Results limit
 * @returns {Promise<Array>} List of notifications
 */
export const getAll = async (params = {}) => {
    const { data } = await apiClient.get('/notifications', { params });
    return data;
};

/**
 * Get unread notification count
 * @returns {Promise<Object>} Count data { count: number }
 */
export const getUnreadCount = async () => {
    const { data } = await apiClient.get('/notifications/unread-count');
    return data;
};

/**
 * Mark notification as read
 * @param {string} id - Notification ID
 * @returns {Promise<Object>} Updated notification
 */
export const markAsRead = async (id) => {
    const { data } = await apiClient.patch(`/notifications/${id}/read`);
    return data;
};

/**
 * Mark all notifications as read
 * @returns {Promise<void>}
 */
export const markAllAsRead = async () => {
    await apiClient.post('/notifications/mark-all-read');
};

export const notificationsService = {
    getAll,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
};

export default notificationsService;
