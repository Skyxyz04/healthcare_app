/**
 * Pharmacy API Service
 * Handles all pharmacy related API calls
 */
import apiClient from '../lib/api';

/**
 * List pharmacy products with optional filters
 * @param {Object} params - Filter parameters
 * @param {string} [params.category] - Filter by category
 * @param {string} [params.search] - Search term
 * @param {number} [params.limit=20] - Results limit
 * @param {number} [params.offset=0] - Results offset
 * @returns {Promise<Array>} List of products
 */
export const listProducts = async (params = {}) => {
    const { data } = await apiClient.get('/pharmacy/products', { params });
    return data;
};

/**
 * Get pharmacy product categories
 * @returns {Promise<Array>} List of categories
 */
export const getCategories = async () => {
    const { data } = await apiClient.get('/pharmacy/categories');
    return data;
};

/**
 * Get product by ID
 * @param {string} id - Product ID
 * @returns {Promise<Object>} Product data
 */
export const getProductById = async (id) => {
    const { data } = await apiClient.get(`/pharmacy/products/${id}`);
    return data;
};

/**
 * List pharmacies
 * @returns {Promise<Array>} List of pharmacies
 */
export const listPharmacies = async () => {
    const { data } = await apiClient.get('/pharmacy/pharmacies');
    return data;
};

/**
 * Create a pharmacy order
 * @param {Object} orderData - Order data
 * @returns {Promise<Object>} Created order
 */
export const createOrder = async (orderData) => {
    const { data } = await apiClient.post('/pharmacy/orders', orderData);
    return data;
};

/**
 * Get user's pharmacy orders
 * @returns {Promise<Array>} List of orders
 */
export const getUserOrders = async () => {
    const { data } = await apiClient.get('/pharmacy/orders');
    return data;
};

export const pharmacyService = {
    listProducts,
    getCategories,
    getProductById,
    listPharmacies,
    createOrder,
    getUserOrders,
};

export default pharmacyService;
