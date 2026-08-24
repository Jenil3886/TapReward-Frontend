import axios from 'axios';

const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL;
  }
  
  const origin = window.location.origin;
  
  // 1. Support VS Code Dev Tunnels (e.g., abcd-5173.devtunnels.ms -> abcd-5000.devtunnels.ms)
  if (origin.includes('-5173.')) {
    return origin.replace('-5173.', '-5000.') + '/api/v1';
  }
  
  // 2. Support standard localhost or local network IPs (e.g., 192.168.1.15:5173 -> 192.168.1.15:5000)
  if (origin.includes(':5173')) {
    return origin.replace(':5173', ':5000') + '/api/v1';
  }
  
  return 'http://localhost:5000/api/v1';
};

const API_BASE_URL = getApiBaseUrl();

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Enables sending of HttpOnly cookies (for refresh tokens)
  headers: {
    'Content-Type': 'application/json',
  },
});

// Variables to queue requests during a refresh token rotation cycle
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

// Response interceptor to handle automatic refresh token rotation on 401 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if error is 401 (Unauthorized) and the request hasn't been retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      
      // If a refresh is already in progress, queue this request
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Trigger refresh endpoint to rotate tokens
        const response = await axios.post(
          `${API_BASE_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        const { accessToken } = response.data.data;

        // Set the new access token in headers and sync with localStorage
        api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
        originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
        localStorage.setItem('accessToken', accessToken);

        // Resolve all queued requests with the new token
        processQueue(null, accessToken);
        
        // Re-execute original request
        return api(originalRequest);
      } catch (refreshError) {
        // Reject all queued requests and clear headers
        processQueue(refreshError, null);
        delete api.defaults.headers.common['Authorization'];
        localStorage.removeItem('accessToken');
        
        // Emit logout event
        window.dispatchEvent(new Event('auth:logout'));
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
