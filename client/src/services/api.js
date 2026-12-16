
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Attach JWT to authenticated requests
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("weatherwear_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle authentication errors centrally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem("weatherwear_token");
      sessionStorage.removeItem("weatherwear_user");
    }

    return Promise.reject(error);
  }
);

export default api;
