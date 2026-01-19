/**
 * Users API Service
 * Handles all user profile related API calls
 */
import apiClient from '../lib/api';

// ============================================
// Admin Functions
// ============================================

/**
 * List all users (admin function)
 * @param {Object} params - Query parameters
 * @param {string} [params.search] - Search term
 * @param {number} [params.limit=20] - Results limit
 * @param {number} [params.offset=0] - Results offset
 * @returns {Promise<Array>} List of users
 */
export const listAll = async (params = {}) => {
    const { data } = await apiClient.get('/users', { params });
    return data;
};

/**
 * Get user by ID (admin function)
 * @param {string} id - User ID
 * @returns {Promise<Object>} User data with allergies
 */
export const getById = async (id) => {
    const { data } = await apiClient.get(`/users/profile/${id}`);
    return data;
};

// ============================================
// Current User Functions
// ============================================

/**
 * Get current user profile
 * @returns {Promise<Object>} User profile data
 */
export const getProfile = async () => {
    const { data } = await apiClient.get('/users/me');
    return data;
};

/**
 * Update current user profile
 * @param {Object} profileData - Profile data to update
 * @returns {Promise<Object>} Updated profile data
 */
export const updateProfile = async (profileData) => {
    const { data } = await apiClient.patch('/users/me', profileData);
    return data;
};

/**
 * Get user allergies
 * @returns {Promise<Array>} List of allergies
 */
export const getAllergies = async () => {
    const { data } = await apiClient.get('/users/me/allergies');
    return data;
};

/**
 * Add allergy to user profile
 * @param {string} allergy - Allergy to add
 * @returns {Promise<Object>} Created allergy
 */
export const addAllergy = async (allergy) => {
    const { data } = await apiClient.post('/users/me/allergies', { allergy });
    return data;
};

/**
 * Remove allergy from user profile
 * @param {string} id - Allergy ID to remove
 * @returns {Promise<void>}
 */
export const removeAllergy = async (id) => {
    await apiClient.delete(`/users/me/allergies/${id}`);
};

export const usersService = {
    // Admin functions
    listAll,
    getById,
    // User functions
    getProfile,
    updateProfile,
    getAllergies,
    addAllergy,
    removeAllergy,
};

export default usersService;
