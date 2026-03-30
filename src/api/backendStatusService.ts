import axiosInstance from './axiosInstance';

export interface SecureStatusResponse {
  message: string;
  user?: string;
}

export const getSecureStatus = () =>
  axiosInstance.get<SecureStatusResponse>('/api/test/secure');

export const getTeacherOnlyStatus = () =>
  axiosInstance.get<SecureStatusResponse>('/api/test/teacher-only');
