import axiosInstance from './axiosInstance';

export interface UserOption {
  id: string;
  displayName: string;
}

export interface UserProfile {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

const normalizeUserList = (payload: unknown): UserOption[] => {
  if (Array.isArray(payload)) {
    return payload as UserOption[];
  }

  if (payload && typeof payload === 'object' && Array.isArray((payload as { users?: unknown }).users)) {
    return (payload as { users: UserOption[] }).users;
  }

  return [];
};

export const UserClient = {
  getMe: async (): Promise<UserProfile> => {
    const response = await axiosInstance.get<UserProfile>('/api/users/me');
    return response.data;
  },

  getTeachers: async (): Promise<UserOption[]> => {
    const response = await axiosInstance.get<unknown>('/users/teachers');
    return normalizeUserList(response.data);
  },

  getStudents: async (): Promise<UserOption[]> => {
    const response = await axiosInstance.get<unknown>('/users/students');
    return normalizeUserList(response.data);
  },
};
