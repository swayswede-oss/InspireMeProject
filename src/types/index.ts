export type UserRole = 'STUDENT' | 'TEACHER' | 'ADMIN' | 'BOSS';
export type LessonStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Lesson {
  id: string;
  teacherId: string;
  studentId: string;
  scheduledAt: string; // ISO String
  durationMinutes: number;
  status: LessonStatus;
}
