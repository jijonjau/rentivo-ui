import axios, { AxiosError } from 'axios';
import { toast } from 'sonner';

declare module 'axios' {
  interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

let refreshPromise: Promise<void> | null = null;

const isAuthEndpoint = (url?: string) =>
  [
    '/auth/login',
    '/auth/register',
    '/auth/verify-otp',
    '/auth/refresh',
    '/auth/reset-password',
  ].some((endpoint) => url?.includes(endpoint));

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/v1`,
  timeout: 30000,
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use((config) => {
  if (config.authToken === false) return config;

  const tokenType = config.authToken;

  if (tokenType === 'otp' || tokenType === 'passwordReset') {
    const token = sessionStorage.getItem(`${tokenType}Token`);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error: AxiosError<{ statusDesc?: string; message?: string }>) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    // Avoid handling refresh endpoint errors recursively.
    if (originalRequest?.url?.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    if (!error.response) {
      const message = 'Unable to connect to the server. Please try again.';
      toast.error(message);
      return Promise.reject(new ApiError(0, message));
    }

    // Attempt token refresh for expired sessions.
    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint(originalRequest.url)
    ) {
      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          refreshPromise = axiosInstance
            .post('/auth/refresh', {})
            .then(() => undefined)
            .finally(() => {
              refreshPromise = null;
            });
        }

        await refreshPromise;

        // Retry original request using the refreshed cookie.
        return axiosInstance(originalRequest);
      } catch {
        const message = 'Your session has expired. Please log in again.';

        toast.error(message);

        if (typeof window !== 'undefined') {
          window.location.assign('/auth/login');
        }

        return Promise.reject(new ApiError(401, message));
      }
    }

    const serverMessage =
      error.response.data?.statusDesc || error.response.data?.message;

    const messages: Record<number, string> = {
      400: 'Invalid request. Please check your details.',
      401: 'Your session has expired or your credentials are invalid.',
      403: "You don't have permission to perform this action.",
      409: 'This resource already exists.',
      500: 'Something went wrong on the server. Please try again later.',
    };

    const message =
      serverMessage || messages[status!] || 'An unexpected error occurred.';

    toast.error(message);

    return Promise.reject(new ApiError(status!, message));
  }
);

export default axiosInstance;
