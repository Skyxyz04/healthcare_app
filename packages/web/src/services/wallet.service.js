/**
 * Wallet API Service
 * Handles all wallet and payment related API calls
 */
import apiClient from '../lib/api';

/**
 * Get wallet balance
 * @returns {Promise<Object>} Balance data { balance: number }
 */
export const getBalance = async () => {
    const { data } = await apiClient.get('/wallet/balance');
    return data;
};

/**
 * Get wallet transactions
 * @param {number} [limit=20] - Results limit
 * @returns {Promise<Array>} List of transactions
 */
export const getTransactions = async (limit = 20) => {
    const { data } = await apiClient.get('/wallet/transactions', { params: { limit } });
    return data;
};

/**
 * Top up wallet
 * @param {number} amount - Amount to top up
 * @returns {Promise<Object>} Transaction record
 */
export const topUp = async (amount) => {
    const { data } = await apiClient.post('/wallet/topup', { amount });
    return data;
};

/**
 * Get payment methods
 * @returns {Promise<Array>} List of payment methods
 */
export const getPaymentMethods = async () => {
    const { data } = await apiClient.get('/wallet/payment-methods');
    return data;
};

/**
 * Add payment method
 * @param {Object} methodData - Payment method data
 * @returns {Promise<Object>} Created payment method
 */
export const addPaymentMethod = async (methodData) => {
    const { data } = await apiClient.post('/wallet/payment-methods', methodData);
    return data;
};

/**
 * Remove payment method
 * @param {string} id - Payment method ID
 * @returns {Promise<void>}
 */
export const removePaymentMethod = async (id) => {
    await apiClient.delete(`/wallet/payment-methods/${id}`);
};

export const walletService = {
    getBalance,
    getTransactions,
    topUp,
    getPaymentMethods,
    addPaymentMethod,
    removePaymentMethod,
};

export default walletService;
