/**
 * API Client Configuration
 * Base axios instance for all API calls
 */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Include cookies for authentication
});

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // Add any request modifications here (e.g., auth tokens)
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle common errors
        if (error.response) {
            const { status } = error.response;

            if (status === 401) {
                // Unauthorized - could redirect to login
                console.error('Unauthorized access - redirecting to login');
            } else if (status === 403) {
                console.error('Forbidden access');
            } else if (status === 500) {
                console.error('Server error');
            }
        }

        return Promise.reject(error);
    }
);

export default apiClient;
