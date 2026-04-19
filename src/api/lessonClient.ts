import { axiosInstance } from './axiosInstance';
import { Lesson } from '../types';

export interface LessonRequest {
  teacherId: string;
  studentId: string;
  scheduledAt: string;
  durationMinutes: number;
}

export interface LessonResponse {
  id: string;
  teacherId: string;
  studentId: string;
  scheduledAt: string;
  durationMinutes: number;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}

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
      '/lessons/schedule',
      lessonRequest
    );
    return response.data;
  },

  /**
   * Get a lesson by ID
   */
  getLessonById: async (id: string): Promise<Lesson> => {
    const response = await axiosInstance.get<Lesson>(`/lessons/${id}`);
    return response.data;
  },

  /**
   * Get all lessons for a specific student
   */
  getLessonsByStudent: async (studentId: string): Promise<Lesson[]> => {
    const response = await axiosInstance.get<Lesson[]>(
      `/lessons/student/${studentId}`
    );
    return response.data;
  },

  /**
   * Get all lessons for a specific teacher
   */
  getLessonsByTeacher: async (teacherId: string): Promise<Lesson[]> => {
    const response = await axiosInstance.get<Lesson[]>(
      `/lessons/teacher/${teacherId}`
    );
    return response.data;
  },

  /**
   * Delete/cancel a lesson
   */
  deleteLesson: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/lessons/${id}`);
  },

  /**
   * Get all lessons
   */
  getAllLessons: async (): Promise<Lesson[]> => {
    const response = await axiosInstance.get<Lesson[]>('/lessons');
    return response.data;
  },
};
