import axios from "axios";

/**
 * Central Axios instance. Point NEXT_PUBLIC_API_URL at your backend when ready.
 * Interceptors below are where you attach auth tokens and normalise errors.
 */
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "/api",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem("access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    // Normalise error shape for the UI layer.
    const message =
      error?.response?.data?.message ?? error?.message ?? "Request failed";
    return Promise.reject(new Error(message));
  },
);
