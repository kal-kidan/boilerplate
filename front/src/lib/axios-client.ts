import axios from 'axios';

let API_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;
if (!API_URL) {
  try {
    const { protocol, hostname } = window.location;
    API_URL = `${protocol}//${hostname}:3000`;
  } catch {
    API_URL = 'http://localhost:3000';
  }
}

export const API = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 60000,
  headers: {
    'Cache-Control': 'no-cache',
    Pragma: 'no-cache',
  },
});

let isRefreshing = false;
let pendingQueue: Array<{
  resolve: (token?: any) => void;
  reject: (err?: any) => void;
}> = [];

function processQueue(error: any) {
  pendingQueue.forEach(({ reject }) => reject(error));
  pendingQueue = [];
}

API.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    const url = originalRequest?.url ?? '';
    // Do not refresh on auth endpoints that legitimately return 401 (wrong password, etc.).
    // Note: `/users/me` must NOT be excluded — it is the primary session check and must
    // trigger refresh when the access cookie expires while the refresh cookie is valid.
    const skipRefresh =
      url.includes('/auth/refresh') ||
      url.includes('/auth/login') ||
      url.includes('/auth/register');

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !skipRefresh
    ) {
      originalRequest._retry = true;
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingQueue.push({ resolve, reject });
        })
          .then(() => API(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;
      try {
        await API.post('/auth/refresh', {}, { withCredentials: true });
        pendingQueue.forEach(({ resolve }) => resolve());
        pendingQueue = [];
        return API(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        if (!originalRequest.skipAuthRedirect) {
          console.error('Token refresh failed. Redirecting to login.');
          window.location.href = '/auth';
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);
