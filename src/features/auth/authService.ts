import axiosInstance from '../../api/axiosInstance';
import { User, UserRole } from '../../types/UserRole';

interface LoginCredentials {
  email: string;
  password: string;
}

interface ServiceAuthResponse {
  token: string;
  user: User;
}

interface BackendLoginResponse {
  token: string;
  id?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  username: string;
  role: string;
}

const resolveRole = (role: string): UserRole => {
  const normalized = role.toUpperCase();
  if (normalized in UserRole) {
    return UserRole[normalized as keyof typeof UserRole];
  }

  return UserRole.STUDENT;
};

export const login = async (credentials: LoginCredentials): Promise<ServiceAuthResponse> => {
  const response = await axiosInstance.post<BackendLoginResponse>('/api/auth/login', {
    email: credentials.email,
    // Keep backward-compatible alias for older backend handlers.
    username: credentials.email,
    password: credentials.password,
  });

  const userId = response.data.id || response.data.username || credentials.email;
  const email = response.data.email || credentials.email;
  const name = [response.data.firstName, response.data.lastName].filter(Boolean).join(' ')
    || response.data.username
    || email;

  const user: User = {
    id: userId,
    email,
    name,
    role: resolveRole(response.data.role),
  };

  return { token: response.data.token, user };
};
