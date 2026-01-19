/**
 * Lab API Service
 * Handles all lab test related API calls
 */
import apiClient from '../lib/api';

/**
 * List lab tests with optional filters
 * @param {Object} params - Filter parameters
 * @param {string} [params.category] - Filter by category
 * @param {string} [params.search] - Search term
 * @param {number} [params.limit=20] - Results limit
 * @param {number} [params.offset=0] - Results offset
 * @returns {Promise<Array>} List of lab tests
 */
export const listTests = async (params = {}) => {
    const { data } = await apiClient.get('/lab/tests', { params });
    return data;
};

/**
 * Get lab test categories
 * @returns {Promise<Array>} List of categories
 */
export const getCategories = async () => {
    const { data } = await apiClient.get('/lab/categories');
    return data;
};

/**
 * Get lab test by ID
 * @param {string} id - Test ID
 * @returns {Promise<Object>} Lab test data
 */
export const getTestById = async (id) => {
    const { data } = await apiClient.get(`/lab/tests/${id}`);
    return data;
};

/**
 * Create a lab booking
 * @param {Object} bookingData - Booking data
 * @returns {Promise<Object>} Created booking
 */
export const createBooking = async (bookingData) => {
    const { data } = await apiClient.post('/lab/bookings', bookingData);
    return data;
};

/**
 * Get user's lab bookings
 * @returns {Promise<Array>} List of bookings
 */
export const getUserBookings = async () => {
    const { data } = await apiClient.get('/lab/bookings');
    return data;
};

export const labService = {
    listTests,
    getCategories,
    getTestById,
    createBooking,
    getUserBookings,
};

export default labService;
