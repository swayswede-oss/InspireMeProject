export type UserRole = 'STUDENT' | 'TEACHER' | 'ADMIN' | 'BOSS';
export type LessonStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
export type MemoRecipient = 'ALL' | 'TEACHER' | 'ADMIN' | 'STUDENT';
export type AttendanceStatus = 'ATTENDED' | 'SDC' | 'PLANNED_CANCELLATION' | 'SICK_OR_EMERGENCY';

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
  scheduleAt: string; // ISO String — backend field name
  scheduledAt?: string; // legacy alias
  durationMinutes: number;
  status: LessonStatus;
}

export interface MemoResponse {
  id: number;
  title: string;
  content: string;
  recipient: MemoRecipient;
  userId: number;
  senderUsername: string;
  senderRole: string;
  createdAt: string;
}
