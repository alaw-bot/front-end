
// File: resell panel src/api/
import axios from 'axios';

// Create a central axios instance for all API calls
const api = axios.create({
    // IMPORTANT: Make sure this URL matches your backend server address
    // This will be something like 'http://localhost:8000/api/v1'
    baseURL: import.meta.env.VITE_API_BASE_URL,
});

// ===================================================================
// --- 1. Request Interceptor: Runs BEFORE any request is sent ---
// ===================================================================
// This automatically adds the authentication token to every outgoing request.
api.interceptors.request.use(
    (config) => {
        // Get the token from localStorage
        const token = localStorage.getItem('authToken');
        
        if (token) {
            // If a token exists, add it to the 'Authorization' header.
            // The backend's 'authenticate.js' middleware expects this 'Bearer <token>' format.
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        
        return config; // Return the modified config to proceed with the request
    },
    (error) => {
        // Handle any errors that occur during the request setup
        return Promise.reject(error);
    }
);

// ===================================================================
// --- 2. Response Interceptor (NEW): Runs AFTER a response is received ---
// ===================================================================
// This checks for authentication errors (like an expired token) coming back from the backend.
api.interceptors.response.use(
    // If the response is successful (status 2xx), just return it without any changes
    (response) => {
        return response;
    },
    // If the response has an error (status 4xx, 5xx), this function runs
    (error) => {
        // Specifically check if the error is a '401 Unauthorized' error
        if (error.response && error.response.status === 401) {
            console.error("Authentication Error: Token is invalid or expired. Logging out.");
            
            // Remove the invalid token from storage
            localStorage.removeItem('authToken');
            
            // Redirect the user to the login page to get a new token.
            // This prevents the app from being stuck in a broken, logged-in-but-unauthorized state.
            // We check to avoid an infinite redirect loop if the login page itself is the one causing the 401.
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        
        // For all other errors (like 500, 404, etc.), just pass them along to be handled by the component's catch block.
        return Promise.reject(error);
    }
);

export default api;
