/**
 * Orders API Service
 * Handles all orders related API calls
 */
import apiClient from '../lib/api';

/**
 * Get user's order history
 * @returns {Promise<Array>} List of orders
 */
export const getOrders = async () => {
    const { data } = await apiClient.get('/orders');
    return data;
};

/**
 * Get order by ID
 * @param {string} id - Order ID
 * @returns {Promise<Object>} Order data
 */
export const getOrderById = async (id) => {
    const { data } = await apiClient.get(`/orders/${id}`);
    return data;
};

/**
 * Create a new order
 * @param {Object} orderData - Order data
 * @returns {Promise<Object>} Created order
 */
export const createOrder = async (orderData) => {
    const { data } = await apiClient.post('/orders', orderData);
    return data;
};

export const ordersService = {
    getOrders,
    getOrderById,
    createOrder,
};

export default ordersService;
