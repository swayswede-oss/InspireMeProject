// ...existing code...
export enum UserRole {
  BOSS = 'BOSS',
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT'
}

export type User = {
  id: string;
  email?: string;
  name?: string;
  role: UserRole;
};

export type LoginResponse = {
  token: string;
  user: User;
};

// ...existing code...