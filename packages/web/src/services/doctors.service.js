/**
 * Doctors API Service
 * Handles all doctor related API calls
 */
import apiClient from '../lib/api';

/**
 * List doctors with optional filters
 * @param {Object} params - Filter parameters
 * @param {string} [params.hospitalId] - Filter by hospital
 * @param {string} [params.specialty] - Filter by specialty
 * @param {number} [params.minRating] - Minimum rating filter
 * @param {number} [params.maxPrice] - Maximum price filter
 * @param {string} [params.search] - Search term
 * @param {string} [params.sortBy] - Sort field (rating, price, name)
 * @param {string} [params.sortOrder] - Sort order (asc, desc)
 * @param {number} [params.limit=20] - Results limit
 * @param {number} [params.offset=0] - Results offset
 * @returns {Promise<Array>} List of doctors
 */
export const list = async (params = {}) => {
    const { data } = await apiClient.get('/doctors', { params });
    return data;
};

/**
 * Get doctor by ID
 * @param {string} id - Doctor ID
 * @returns {Promise<Object>} Doctor data
 */
export const getById = async (id) => {
    const { data } = await apiClient.get(`/doctors/${id}`);
    return data;
};

/**
 * Add review for a doctor
 * @param {string} doctorId - Doctor ID
 * @param {Object} reviewData - Review data
 * @param {number} reviewData.rating - Rating (1-5)
 * @param {string} [reviewData.comment] - Optional comment
 * @returns {Promise<Object>} Created review
 */
export const addReview = async (doctorId, reviewData) => {
    const { data } = await apiClient.post(`/doctors/${doctorId}/reviews`, reviewData);
    return data;
};

export const doctorsService = {
    list,
    getById,
    addReview,
};

export default doctorsService;
