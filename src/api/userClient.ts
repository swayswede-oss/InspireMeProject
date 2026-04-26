import axiosInstance from './axiosInstance';

export interface UserOption {
  id: string;
  displayName: string;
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
  getTeachers: async (): Promise<UserOption[]> => {
    const response = await axiosInstance.get<unknown>('/users/teachers');
    return normalizeUserList(response.data);
  },

  getStudents: async (): Promise<UserOption[]> => {
    const response = await axiosInstance.get<unknown>('/users/students');
    return normalizeUserList(response.data);
  },
};
