import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/stores/authStore";
import NetInfo from "@react-native-community/netinfo";
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { router } from "expo-router";
import { getCSRFTokenString } from "../storage/mmkvStorage";
import { refreshTokenApi } from "./auth";

/* ----------------------------------
 * Axios type augmentation
 * ---------------------------------- */
declare module "axios" {
  export interface AxiosRequestConfig {
    _retry?: boolean;
    skipAuthRefresh?: boolean;
    retryCount?: number;
  }
}

/* ----------------------------------
 * Axios instance
 * ---------------------------------- */
export const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/* ----------------------------------
 * Request interceptor
 * ---------------------------------- */
apiClient.interceptors.request.use(
  async (config) => {
    const token = useAuthStore.getState().authToken;

    const csrfToken = getCSRFTokenString();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (csrfToken) {
      config.headers["X-CSRF-Token"] = csrfToken;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

/* ----------------------------------
 * Refresh queue
 * ---------------------------------- */
let isRefreshing = false;
let failedQueue: {
  resolve: (token: string) => void;
  reject: (error: AxiosError) => void;
}[] = [];

const processQueue = (error: AxiosError | null, token: string | null) => {
  failedQueue.forEach((promise) => {
    if (error) promise.reject(error);
    else promise.resolve(token as string);
  });

  failedQueue = [];
};

/* ----------------------------------
 * Response interceptor with fixes
 * ---------------------------------- */
const MAX_RETRIES = 2;

apiClient.interceptors.response.use(
  (response) => response.data,

  async (error: AxiosError & { config?: AxiosRequestConfig }) => {
    const originalRequest = error.config as AxiosRequestConfig;

    const status = error.response?.status;
    const url = originalRequest?.url || "";

    // ------------------------------
    // 1️⃣ Check network connectivity
    // ------------------------------
    const netState = await NetInfo.fetch();
    if (!netState.isConnected) {
      return Promise.reject(
        new Error("No internet connection. Please try again when online."),
      );
    }

    // ------------------------------
    // 2️⃣ Timeout error
    // ------------------------------
    if (error.code === "ECONNABORTED") {
      return Promise.reject(
        new Error("Request timed out. Please check your connection."),
      );
    }

    // ------------------------------
    // 3️⃣ Detect auth routes (skip refresh/logout)
    // ------------------------------
    const isAuthRoute =
      url.includes("/auth/login") ||
      url.includes("/auth/signup") ||
      url.includes("/auth/verify-otp") ||
      url.includes("/auth/forgot-password") ||
      url.includes("/auth/reset-password") ||
      url.includes("/auth/refresh-token");

    // ------------------------------
    // 4️⃣ Retry only for network/5xx errors
    // ------------------------------
    const shouldRetry = !status || status >= 500;

    originalRequest.retryCount = originalRequest.retryCount || 0;

    if (shouldRetry && originalRequest.retryCount < MAX_RETRIES) {
      originalRequest.retryCount += 1;
      return apiClient(originalRequest);
    }

    // ------------------------------
    // 5️⃣ Handle unauthorized (401) + refresh token
    // ------------------------------
    const isUnauthorized = status === 401;

    if (
      isUnauthorized &&
      !isAuthRoute && // ✅ important: do not refresh for auth routes
      !originalRequest._retry &&
      !originalRequest.skipAuthRefresh
    ) {
      originalRequest._retry = true;

      // if already refreshing, queue the request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token) => {
              originalRequest.headers = originalRequest.headers || {};
              originalRequest.headers.Authorization = `Bearer ${token}`;
              resolve(apiClient(originalRequest));
            },
            reject,
          });
        });
      }

      isRefreshing = true;

      try {
        const { refreshToken } = useAuthStore.getState();
        if (!refreshToken) throw error;

        const res = await refreshTokenApi(refreshToken);

        const { accessToken } = res.data;

        useAuthStore.setState({
          authToken: accessToken,
        });

        processQueue(null, accessToken);

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        return apiClient(originalRequest);
      } catch (refreshError: any) {
        processQueue(refreshError as AxiosError, null);

        // logout user if refresh fails
        useAuthStore.getState().resetStore();
        router.replace(ROUTES.AUTH.LOGIN);

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // ------------------------------
    // 6️⃣ Handle server errors (5xx)
    // ------------------------------
    if (status && status >= 500) {
      return Promise.reject(new Error("Server error. Please try again later."));
    }

    // ------------------------------
    // 7️⃣ Return clean backend error message (optional improvement)
    // ------------------------------
    const errorMessage =
      (error.response?.data as any)?.error?.message ||
      (error.response?.data as any)?.message ||
      error.message ||
      "Something went wrong";

    return Promise.reject(new Error(errorMessage));
  },
);
