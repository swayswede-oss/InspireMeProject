import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/authContext';
import { Lesson } from '../types';
import { LessonClient, LessonRequest } from '../api/lessonClient';
import { UserClient, UserOption } from '../api/userClient';
import './LessonDashboard.css';

interface LessonDashboardProps {
  embedded?: boolean;
  title?: string;
  description?: string;
}

export const LessonDashboard: React.FC<LessonDashboardProps> = ({
  embedded = false,
  title = 'Lesson Management',
  description = 'Boss and admin users schedule, review, and cancel lessons for the studio.',
}) => {
  const { user } = useAuth();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [teachers, setTeachers] = useState<UserOption[]>([]);
  const [students, setStudents] = useState<UserOption[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersLoadError, setUsersLoadError] = useState<string | null>(null);
  const canManageLessons = user?.role === 'ADMIN' || user?.role === 'BOSS';

  // Form state for scheduling new lesson
  const [formData, setFormData] = useState<LessonRequest>({
    teacherId: '',
    studentId: '',
    scheduleAt: '',
    durationMinutes: 45,
  });

  // Fetch lessons on component mount
  useEffect(() => {
    fetchLessons();
  }, [user?.id, user?.role]);

  useEffect(() => {
    if (!canManageLessons) {
      return;
    }

    void fetchAssignableUsers();
  }, [canManageLessons]);

  const fetchAssignableUsers = async () => {
    try {
      setLoadingUsers(true);
      setUsersLoadError(null);
      const [teachersResponse, studentsResponse] = await Promise.all([
        UserClient.getTeachers(),
        UserClient.getStudents(),
      ]);

      setTeachers(teachersResponse);
      setStudents(studentsResponse);
    } catch (err) {
      setUsersLoadError(err instanceof Error ? err.message : 'Failed to load users');
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchLessons = async () => {
    try {
      setLoading(true);
      setError(null);
      let fetchedLessons: Lesson[] = [];

      if (canManageLessons) {
        fetchedLessons = await LessonClient.getAllLessons();
      } else if (user?.role === 'TEACHER') {
        fetchedLessons = await LessonClient.getLessonsByTeacher(user.id);
      } else if (user?.role === 'STUDENT') {
        fetchedLessons = await LessonClient.getLessonsByStudent(user.id);
      }

      setLessons(fetchedLessons);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load lessons'
      );
      console.error('Error fetching lessons:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleLesson = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!canManageLessons) {
      setError('Only boss and admin users can schedule lessons.');
      return;
    }

    if (!formData.scheduleAt || !formData.teacherId || !formData.studentId) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setError(null);
      const newLesson = await LessonClient.scheduleLesson(formData);
      setLessons([...lessons, newLesson]);
      setFormData({
        teacherId: '',
        studentId: '',
        scheduleAt: '',
        durationMinutes: 45,
      });
      setShowForm(false);
      alert('Lesson scheduled successfully!');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to schedule lesson'
      );
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    if (!canManageLessons) {
      setError('Only boss and admin users can cancel lessons.');
      return;
    }

    if (!window.confirm('Are you sure you want to cancel this lesson?')) {
      return;
    }

    try {
      await LessonClient.deleteLesson(lessonId);
      setLessons(lessons.filter((lesson) => lesson.id !== lessonId));
      alert('Lesson cancelled successfully!');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to cancel lesson'
      );
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'SCHEDULED':
        return 'status-badge scheduled';
      case 'COMPLETED':
        return 'status-badge completed';
      case 'CANCELLED':
        return 'status-badge cancelled';
      default:
        return 'status-badge';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="lesson-dashboard loading">
        <p>Loading lessons...</p>
      </div>
    );
  }

  return (
    <div className={`lesson-dashboard${embedded ? ' lesson-dashboard-embedded' : ''}`}>
      <div className="lesson-dashboard-header">
        <div>
          <h1>{title}</h1>
          <p className="lesson-dashboard-description">{description}</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {usersLoadError && canManageLessons && (
        <div className="mb-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
          Could not load teacher/student options for new scheduling right now. You can still view and refresh lessons.
        </div>
      )}

      <div className="dashboard-controls">
        {canManageLessons && (
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : 'Schedule New Lesson'}
          </button>
        )}
        <button className="btn btn-secondary" onClick={fetchLessons}>
          Refresh
        </button>
      </div>

      {showForm && (
        <form className="lesson-form" onSubmit={handleScheduleLesson}>
          <h2>Schedule a New Lesson</h2>

          <div className="form-group">
            <label htmlFor="teacher">Teacher *</label>
            <select
              id="teacher"
              value={formData.teacherId}
              onChange={(e) =>
                setFormData({ ...formData, teacherId: e.target.value })
              }
              required
              disabled={loadingUsers}
            >
              <option value="">{loadingUsers ? 'Loading teachers...' : 'Select teacher'}</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.displayName} ({teacher.id})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="student">Student *</label>
            <select
              id="student"
              value={formData.studentId}
              onChange={(e) =>
                setFormData({ ...formData, studentId: e.target.value })
              }
              required
              disabled={loadingUsers}
            >
              <option value="">{loadingUsers ? 'Loading students...' : 'Select student'}</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.displayName} ({student.id})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="scheduledAt">Date & Time *</label>
            <input
              id="scheduledAt"
              type="datetime-local"
              value={formData.scheduleAt}
              onChange={(e) =>
                setFormData({ ...formData, scheduleAt: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="duration">Duration (minutes) *</label>
            <input
              id="duration"
              type="number"
              value={formData.durationMinutes}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  durationMinutes: parseInt(e.target.value),
                })
              }
              min="15"
              max="180"
              required
            />
          </div>

          <button type="submit" className="btn btn-success">
            Schedule Lesson
          </button>
        </form>
      )}

      <div className="lessons-container">
        {lessons.length === 0 ? (
          <div className="no-lessons">
            <p>No lessons found</p>
          </div>
        ) : (
          <table className="lessons-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Teacher ID</th>
                <th>Student ID</th>
                <th>Scheduled At</th>
                <th>Duration (min)</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((lesson) => (
                <tr key={lesson.id}>
                  <td>{lesson.id}</td>
                  <td>{lesson.teacherId}</td>
                  <td>{lesson.studentId}</td>
                  <td>{formatDate(lesson.scheduleAt || lesson.scheduledAt || '')}</td>
                  <td>{lesson.durationMinutes}</td>
                  <td>
                    <span className={getStatusBadgeClass(lesson.status)}>
                      {lesson.status}
                    </span>
                  </td>
                  <td>
                    {canManageLessons && (
                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => handleDeleteLesson(lesson.id)}
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default LessonDashboard;
