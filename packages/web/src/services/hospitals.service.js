/**
 * Hospitals API Service
 * Handles all hospital related API calls
 */
import apiClient from '../lib/api';

/**
 * List hospitals with optional filters
 * @param {Object} params - Filter parameters
 * @param {string} [params.search] - Search term
 * @param {string} [params.type] - Hospital type
 * @param {number} [params.limit=20] - Results limit
 * @param {number} [params.offset=0] - Results offset
 * @returns {Promise<Array>} List of hospitals
 */
export const list = async (params = {}) => {
    const { data } = await apiClient.get('/hospitals', { params });
    return data;
};

/**
 * Get hospital by ID
 * @param {string} id - Hospital ID
 * @returns {Promise<Object>} Hospital data
 */
export const getById = async (id) => {
    const { data } = await apiClient.get(`/hospitals/${id}`);
    return data;
};

export const hospitalsService = {
    list,
    getById,
};

export default hospitalsService;
