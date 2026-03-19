// src/api/client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://your-backend-url/api' // Ask Adan for this!
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // Or wherever you store it
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
