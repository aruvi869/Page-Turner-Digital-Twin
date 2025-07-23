// src/utils/axios.js
import axios from 'axios';

// Set base URL from environment variable (VITE_... is required for Vite builds)
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Must be set in Vercel
  withCredentials: true, // Optional: for cookies/auth if needed
});

// Attach Authorization header with Bearer token
API.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');

    if (userInfo) {
      try {
        const { token } = JSON.parse(userInfo);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (err) {
        console.error('❌ Failed to parse userInfo:', err);
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
