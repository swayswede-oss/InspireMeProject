import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const normalizeBaseUrl = (baseUrl: string): string => baseUrl.replace(/\/+$/, '');

const splitPathSegments = (value: string): string[] => {
  try {
    return new URL(value).pathname.split('/').filter(Boolean);
  } catch {
    return value.split('/').filter(Boolean);
  }
};

const normalizeRequestPath = (baseUrl: string, requestUrl: string): string => {
  if (/^https?:\/\//i.test(requestUrl)) {
    return requestUrl;
  }

  const baseSegments = splitPathSegments(baseUrl);
  const requestSegments = requestUrl.split('/').filter(Boolean);

  if (
    baseSegments.length > 0 &&
    requestSegments.length >= baseSegments.length &&
    baseSegments.every((segment, index) => requestSegments[index] === segment)
  ) {
    const trimmed = requestSegments.slice(baseSegments.length).join('/');
    return trimmed ? `/${trimmed}` : '/';
  }

  return requestUrl.startsWith('/') ? requestUrl : `/${requestUrl}`;
};

const axiosInstance = axios.create({
  baseURL: normalizeBaseUrl(API_BASE_URL),
});

// Add a request interceptor to attach the JWT
axiosInstance.interceptors.request.use((config) => {
  if (config.baseURL && config.url) {
    config.url = normalizeRequestPath(config.baseURL, config.url);
  }

  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
