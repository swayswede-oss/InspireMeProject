import axiosInstance from './axiosInstance';

export type TeacherAttendanceStatus =
  | 'ATTENDED'
  | 'SAME_DAY_CANCELLATION'
  | 'CANCELLED_ADVANCE'
  | 'SICK'
  | 'EMERGENCY'
  | 'NO_SHOW';

export interface TeacherStudentWorkspaceItem {
  studentId: string;
  lessonId: string;
  scheduledAt: string;
  lessonCount: number;
  attendanceStatus: TeacherAttendanceStatus | null;
  noteContent: string;
  markedAt: string | null;
  noteUpdatedAt: string | null;
}

export interface StudentLessonHistoryItem {
  lessonId: string;
  teacherId: string;
  studentId: string;
  scheduledAt: string;
  attendanceStatus: TeacherAttendanceStatus | null;
  noteContent: string;
  markedAt: string | null;
  noteUpdatedAt: string | null;
}

interface TeacherStudentWorkspaceUpdateRequest {
  lessonId: string;
  attendanceStatus: TeacherAttendanceStatus;
  noteContent: string;
}

const isWorkspaceItem = (payload: unknown): payload is TeacherStudentWorkspaceItem => {
  if (!payload || typeof payload !== 'object') {
    return false;
  }

  const candidate = payload as Partial<TeacherStudentWorkspaceItem>;
  return typeof candidate.studentId === 'string' && typeof candidate.lessonId === 'string';
};

const normalizeWorkspaceList = (payload: unknown): TeacherStudentWorkspaceItem[] => {
  if (Array.isArray(payload)) {
    return payload.filter(isWorkspaceItem);
  }

  if (payload && typeof payload === 'object') {
    const record = payload as {
      workspace?: unknown;
      items?: unknown;
      students?: unknown;
    };

    if (Array.isArray(record.workspace)) {
      return record.workspace.filter(isWorkspaceItem);
    }

    if (Array.isArray(record.items)) {
      return record.items.filter(isWorkspaceItem);
    }

    if (Array.isArray(record.students)) {
      return record.students.filter(isWorkspaceItem);
    }
  }

  return [];
};

const normalizeWorkspaceItem = (payload: unknown): TeacherStudentWorkspaceItem => {
  if (isWorkspaceItem(payload)) {
    return payload;
  }

  if (payload && typeof payload === 'object') {
    const record = payload as {
      workspace?: unknown;
      item?: unknown;
      studentWorkspace?: unknown;
    };

    if (isWorkspaceItem(record.workspace)) {
      return record.workspace;
    }

    if (isWorkspaceItem(record.item)) {
      return record.item;
    }

    if (isWorkspaceItem(record.studentWorkspace)) {
      return record.studentWorkspace;
    }
  }

  throw new Error('Teacher workspace response was not in the expected format.');
};

const isStudentLessonHistoryItem = (payload: unknown): payload is StudentLessonHistoryItem => {
  if (!payload || typeof payload !== 'object') {
    return false;
  }

  const candidate = payload as Partial<StudentLessonHistoryItem>;
  return (
    typeof candidate.lessonId === 'string' &&
    typeof candidate.teacherId === 'string' &&
    typeof candidate.studentId === 'string'
  );
};

const normalizeStudentHistoryList = (payload: unknown): StudentLessonHistoryItem[] => {
  if (Array.isArray(payload)) {
    return payload.filter(isStudentLessonHistoryItem);
  }

  if (payload && typeof payload === 'object') {
    const record = payload as {
      history?: unknown;
      lessons?: unknown;
      items?: unknown;
    };

    if (Array.isArray(record.history)) {
      return record.history.filter(isStudentLessonHistoryItem);
    }

    if (Array.isArray(record.lessons)) {
      return record.lessons.filter(isStudentLessonHistoryItem);
    }

    if (Array.isArray(record.items)) {
      return record.items.filter(isStudentLessonHistoryItem);
    }
  }

  return [];
};

export const TeacherWorkspaceClient = {
  getWorkspaceByTeacher: async (teacherId: string): Promise<TeacherStudentWorkspaceItem[]> => {
    const response = await axiosInstance.get<unknown>(`/teacher-workspace/teacher/${teacherId}`);
    return normalizeWorkspaceList(response.data);
  },

  getHistoryByStudent: async (studentId: string): Promise<StudentLessonHistoryItem[]> => {
    const response = await axiosInstance.get<unknown>(`/teacher-workspace/student/${studentId}`);
    return normalizeStudentHistoryList(response.data);
  },

  saveStudentWorkspace: async (
    teacherId: string,
    studentId: string,
    payload: TeacherStudentWorkspaceUpdateRequest,
  ): Promise<TeacherStudentWorkspaceItem> => {
    const response = await axiosInstance.put<unknown>(
      `/teacher-workspace/teacher/${teacherId}/students/${studentId}`,
      payload,
    );
    return normalizeWorkspaceItem(response.data);
  },
};
