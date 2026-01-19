/**
 * Medicine Reminders API Service
 * Handles all medicine reminders related API calls
 */
import apiClient from '../lib/api';

/**
 * Get reminders for a specific date
 * @param {string} [date] - Date (YYYY-MM-DD format), defaults to today
 * @returns {Promise<Array>} List of reminders
 */
export const getReminders = async (date) => {
    const params = date ? { date } : {};
    const { data } = await apiClient.get('/reminders', { params });
    return data;
};

/**
 * Mark medicine as taken
 * @param {string} id - Reminder ID
 * @returns {Promise<Object>} Updated reminder
 */
export const markTaken = async (id) => {
    const { data } = await apiClient.patch(`/reminders/${id}/taken`);
    return data;
};

/**
 * Mark medicine as not taken
 * @param {string} id - Reminder ID
 * @returns {Promise<Object>} Updated reminder
 */
export const markUntaken = async (id) => {
    const { data } = await apiClient.patch(`/reminders/${id}/untaken`);
    return data;
};

/**
 * Create a new reminder
 * @param {Object} reminderData - Reminder data
 * @returns {Promise<Object>} Created reminder
 */
export const createReminder = async (reminderData) => {
    const { data } = await apiClient.post('/reminders', reminderData);
    return data;
};

export const remindersService = {
    getReminders,
    markTaken,
    markUntaken,
    createReminder,
};

export default remindersService;
