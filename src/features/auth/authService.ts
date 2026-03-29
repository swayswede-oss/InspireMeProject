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
  email: string;
  role: string;
}

interface MockUser {
  id: string;
  fullName?: string;
  email: string;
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
  if (import.meta.env.MODE === 'mock') {
    const mockResponse = await axiosInstance.get<MockUser[]>('/users', {
      params: { email: credentials.email },
    });

    const matchedUser = mockResponse.data[0];
    if (!matchedUser) {
      throw new Error('Invalid email or password');
    }

    const user: User = {
      id: matchedUser.id,
      email: matchedUser.email,
      name: matchedUser.fullName ?? matchedUser.email,
      role: resolveRole(matchedUser.role),
    };

    return { token: `mock-token-${matchedUser.id}`, user };
  }

  const response = await axiosInstance.post<BackendLoginResponse>('/auth/login', {
    email: credentials.email,
    password: credentials.password,
  });

  const backendUserEmail = response.data.email || credentials.email;

  const user: User = {
    id: backendUserEmail,
    email: backendUserEmail,
    name: backendUserEmail.split('@')[0] || backendUserEmail,
    role: resolveRole(response.data.role),
  };

  return { token: response.data.token, user };
};
