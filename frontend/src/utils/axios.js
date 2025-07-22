import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Add token to headers for all requests
API.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        const parsedUser = JSON.parse(userInfo);
        const token = parsedUser?.token;

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (err) {
        console.error('Error parsing userInfo from localStorage:', err);
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
