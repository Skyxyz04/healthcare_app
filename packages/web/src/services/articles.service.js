/**
 * Articles API Service
 * Handles all article related API calls
 */
import apiClient from '../lib/api';

/**
 * List articles with optional filters
 * @param {Object} params - Filter parameters
 * @param {string} [params.category] - Filter by category
 * @param {string} [params.search] - Search term
 * @param {number} [params.limit=20] - Results limit
 * @param {number} [params.offset=0] - Results offset
 * @returns {Promise<Array>} List of articles
 */
export const list = async (params = {}) => {
    const { data } = await apiClient.get('/articles', { params });
    return data;
};

/**
 * Get article categories
 * @returns {Promise<Array>} List of categories
 */
export const getCategories = async () => {
    const { data } = await apiClient.get('/articles/categories');
    return data;
};

/**
 * Get article by ID
 * @param {string} id - Article ID
 * @returns {Promise<Object>} Article data
 */
export const getById = async (id) => {
    const { data } = await apiClient.get(`/articles/${id}`);
    return data;
};

export const articlesService = {
    list,
    getCategories,
    getById,
};

export default articlesService;
