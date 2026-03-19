import axiosInstance from '../../api/axiosInstance';
import { AuthResponse, User } from '../../types';

export const login = async (credentials: object): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>('/auth/login', credentials);
  return response.data;
};
