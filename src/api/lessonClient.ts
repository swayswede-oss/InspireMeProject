import axiosInstance from './axiosInstance';
import { Lesson } from '../types';

export interface LessonRequest {
  teacherId: string;
  studentId: string;
  scheduleAt: string;
  durationMinutes: number;
  status?: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}

export interface LessonResponse {
  id: string;
  teacherId: string;
  studentId: string;
  scheduledAt: string;
  durationMinutes: number;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}

const normalizeLessonList = (payload: unknown): Lesson[] => {
  if (Array.isArray(payload)) {
    return payload as Lesson[];
  }

  if (payload && typeof payload === 'object' && Array.isArray((payload as { lessons?: unknown }).lessons)) {
    return (payload as { lessons: Lesson[] }).lessons;
  }

  return [];
};

/**
 * Lesson API Client
 * Handles all lesson-related HTTP requests
 */
export const LessonClient = {
  /**
   * Schedule a new lesson
   */
  scheduleLesson: async (lessonRequest: LessonRequest): Promise<Lesson> => {
    const response = await axiosInstance.post<Lesson>(
      '/api/lessons',
      lessonRequest
    );
    return response.data;
  },

  /**
   * Get a lesson by ID
   */
  getLessonById: async (id: string): Promise<Lesson> => {
    const response = await axiosInstance.get<Lesson>(`/api/lessons/${id}`);
    return response.data;
  },

  /**
   * Get all lessons for a specific student
   */
  getLessonsByStudent: async (studentId: string): Promise<Lesson[]> => {
    const response = await axiosInstance.get<Lesson[]>(
      `/api/lessons/student/${studentId}`
    );
    return normalizeLessonList(response.data);
  },

  /**
   * Get all lessons for a specific teacher
   */
  getLessonsByTeacher: async (teacherId: string): Promise<Lesson[]> => {
    const response = await axiosInstance.get<Lesson[]>(
      `/api/lessons/teacher/${teacherId}`
    );
    return normalizeLessonList(response.data);
  },

  /**
   * Delete/cancel a lesson
   */
  deleteLesson: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/api/lessons/${id}`);
  },

  /**
   * Get all lessons
   */
  getAllLessons: async (): Promise<Lesson[]> => {
    const response = await axiosInstance.get<Lesson[]>('/api/lessons');
    return normalizeLessonList(response.data);
  },
};
