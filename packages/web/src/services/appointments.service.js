/**
 * Appointments API Service
 * Handles all appointment related API calls
 */
import apiClient from '../lib/api';

/**
 * Get all user appointments
 * @returns {Promise<Array>} List of appointments
 */
export const getAll = async () => {
    const { data } = await apiClient.get('/appointments');
    return data;
};

/**
 * Get appointment by ID
 * @param {string} id - Appointment ID
 * @returns {Promise<Object>} Appointment data
 */
export const getById = async (id) => {
    const { data } = await apiClient.get(`/appointments/${id}`);
    return data;
};

/**
 * Create a new appointment
 * @param {Object} appointmentData - Appointment data
 * @param {string} appointmentData.doctorId - Doctor ID
 * @param {string|Date} appointmentData.scheduledAt - Scheduled date/time
 * @param {string} [appointmentData.type='online'] - Appointment type
 * @returns {Promise<Object>} Created appointment
 */
export const create = async (appointmentData) => {
    const { data } = await apiClient.post('/appointments', appointmentData);
    return data;
};

/**
 * Update appointment status
 * @param {string} id - Appointment ID
 * @param {string} status - New status
 * @returns {Promise<Object>} Updated appointment
 */
export const updateStatus = async (id, status) => {
    const { data } = await apiClient.patch(`/appointments/${id}`, { status });
    return data;
};

/**
 * Cancel an appointment
 * @param {string} id - Appointment ID
 * @returns {Promise<void>}
 */
export const cancel = async (id) => {
    await apiClient.delete(`/appointments/${id}`);
};

export const appointmentsService = {
    getAll,
    getById,
    create,
    updateStatus,
    cancel,
};

export default appointmentsService;
