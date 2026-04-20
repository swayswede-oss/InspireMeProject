import { useState, useEffect } from "react";
import axios from 'axios';
import { getSecureStatus, getTeacherOnlyStatus } from "../api/backendStatusService";
import { formatResponseBodyForUi } from '../api/errorFormatting';
import { useAuth } from '../context/authContext';
import { LessonClient } from '../api/lessonClient';
import { Lesson } from '../types';
import './LessonDashboard.css';

const TeacherDashboard = () => {
  const [serverMessage, setServerMessage] = useState<string>("");
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [lessonsLoading, setLessonsLoading] = useState(true);
  const [lessonsError, setLessonsError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    getSecureStatus()
      .then((res) => {
        setServerMessage(res.data.message || 'Connected to backend successfully.');
        return getTeacherOnlyStatus();
      })
      .then((res) => {
        if (res.data.message) {
          setServerMessage((prev) => `${prev} ${res.data.message}`);
        }
      })
      .catch((err: unknown) => {
        if (axios.isAxiosError(err)) {
          const status = err.response?.status ?? 'unknown';
          const responseBody = err.response?.data ?? 'No response body';

          console.error('Secure status request failed', { status, responseBody });
          setServerMessage(
            `Secure status failed (${status}): ${formatResponseBodyForUi(responseBody)}`,
          );
          return;
        }

        console.error('Secure status request failed with non-Axios error', err);
        setServerMessage('Secure status failed due to an unexpected frontend error.');
      });
  }, []);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    LessonClient.getLessonsByTeacher(user.id)
      .then((teacherLessons) => {
        setLessons(teacherLessons);
        setLessonsError(null);
      })
      .catch((err: unknown) => {
        if (axios.isAxiosError(err) && err.response?.status === 403) {
          setLessonsError('The backend is still denying teacher access to lesson data. The teacher dashboard is ready, but the lesson endpoint permissions need to allow teacher reads.');
        } else if (err instanceof Error) {
          setLessonsError(err.message);
        } else {
          setLessonsError('Failed to load assigned lessons.');
        }

        setLessons([]);
      })
      .finally(() => {
        setLessonsLoading(false);
      });
  }, [user?.id]);

  const formatDate = (dateString: string) => new Date(dateString).toLocaleString();

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">My Schedule</h1>
      {serverMessage && (
        <p className="mb-4 text-sm text-blue-700 bg-blue-50 border border-blue-100 rounded-md p-3">{serverMessage}</p>
      )}

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Assigned Lessons</h2>
        <p className="text-gray-600 mb-4">
          Boss and admin users handle lesson scheduling. Teachers review the lessons assigned to them here.
        </p>

        {lessonsError && <div className="alert alert-error">{lessonsError}</div>}

        {lessonsLoading ? (
          <p className="text-gray-500">Loading assigned lessons...</p>
        ) : lessonsError ? null : lessons.length === 0 ? (
          <p className="text-gray-500">No lessons are currently assigned to you.</p>
        ) : (
          <div className="lessons-container">
            <table className="lessons-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student ID</th>
                  <th>Scheduled At</th>
                  <th>Duration (min)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {lessons.map((lesson) => (
                  <tr key={lesson.id}>
                    <td>{lesson.id}</td>
                    <td>{lesson.studentId}</td>
                    <td>{formatDate(lesson.scheduledAt)}</td>
                    <td>{lesson.durationMinutes}</td>
                    <td>
                      <span className={`status-badge ${lesson.status.toLowerCase()}`}>
                        {lesson.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-gray-500">Teacher role is authenticated with backend and now receives scheduled lessons from boss/admin-managed lesson operations.</p>
    </div>
  );
};

export default TeacherDashboard;