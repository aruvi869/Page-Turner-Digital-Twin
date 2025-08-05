import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  // If using Vite: Add VITE_API_BASE_URL in .env for production build
});

// Attach token to every request if available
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
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
