/**
 * Consultations API Service
 * Handles all consultation related API calls
 */
import apiClient from '../lib/api';

/**
 * Get all consultations for current user
 * @returns {Promise<Array>} List of consultations
 */
export const getAll = async () => {
    const { data } = await apiClient.get('/consultations');
    return data;
};

/**
 * Start a new consultation
 * @param {string} appointmentId - Appointment ID
 * @returns {Promise<Object>} Created consultation
 */
export const start = async (appointmentId) => {
    const { data } = await apiClient.post('/consultations', { appointmentId });
    return data;
};

/**
 * Get consultation by ID
 * @param {string} id - Consultation ID
 * @returns {Promise<Object>} Consultation data
 */
export const getById = async (id) => {
    const { data } = await apiClient.get(`/consultations/${id}`);
    return data;
};

/**
 * Get messages for a consultation
 * @param {string} id - Consultation ID
 * @returns {Promise<Array>} List of messages
 */
export const getMessages = async (id) => {
    const { data } = await apiClient.get(`/consultations/${id}/messages`);
    return data;
};

/**
 * Send a message in a consultation
 * @param {string} id - Consultation ID
 * @param {string} message - Message content
 * @returns {Promise<Object>} Created message
 */
export const sendMessage = async (id, message) => {
    const { data } = await apiClient.post(`/consultations/${id}/messages`, { message });
    return data;
};

/**
 * End a consultation
 * @param {string} id - Consultation ID
 * @param {Object} endData - End consultation data
 * @param {string} [endData.diagnosis] - Diagnosis
 * @param {string} [endData.notes] - Notes
 * @returns {Promise<Object>} Updated consultation
 */
export const end = async (id, endData) => {
    const { data } = await apiClient.post(`/consultations/${id}/end`, endData);
    return data;
};

export const consultationsService = {
    getAll,
    start,
    getById,
    getMessages,
    sendMessage,
    end,
};

export default consultationsService;

