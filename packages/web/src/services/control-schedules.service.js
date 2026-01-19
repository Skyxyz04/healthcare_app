/**
 * Control Schedules API Service
 * Handles all control schedule related API calls
 */
import apiClient from '../lib/api';

/**
 * Get user's control schedules
 * @returns {Promise<Array>} List of schedules
 */
export const getSchedules = async () => {
    const { data } = await apiClient.get('/control-schedules');
    return data;
};

/**
 * Get schedule by ID
 * @param {string} id - Schedule ID
 * @returns {Promise<Object>} Schedule data
 */
export const getScheduleById = async (id) => {
    const { data } = await apiClient.get(`/control-schedules/${id}`);
    return data;
};

/**
 * Create a new control schedule
 * @param {Object} scheduleData - Schedule data
 * @returns {Promise<Object>} Created schedule
 */
export const createSchedule = async (scheduleData) => {
    const { data } = await apiClient.post('/control-schedules', scheduleData);
    return data;
};

export const controlSchedulesService = {
    getSchedules,
    getScheduleById,
    createSchedule,
};

export default controlSchedulesService;
