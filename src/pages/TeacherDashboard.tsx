import { useState, useEffect } from "react";
import axios from 'axios';
import { getSecureStatus, getTeacherOnlyStatus } from "../api/backendStatusService";
import { formatResponseBodyForUi } from '../api/errorFormatting';
import { useAuth } from '../context/authContext';
import {
  TeacherAttendanceStatus,
  TeacherStudentWorkspaceItem,
  TeacherWorkspaceClient,
} from '../api/teacherWorkspaceClient';
import MemoPublisher from '../components/memo/MemoPublisher';
import './LessonDashboard.css';

const ATTENDANCE_OPTIONS: Array<{ value: TeacherAttendanceStatus; label: string }> = [
  { value: 'ATTENDED', label: 'Attended' },
  { value: 'CANCELLED_ADVANCE', label: 'Cancellation in Advance' },
  { value: 'EMERGENCY', label: 'Emergency' },
  { value: 'NO_SHOW', label: 'No Show' },
  { value: 'SAME_DAY_CANCELLATION', label: 'Same Day Cancellation' },
  { value: 'SICK', label: 'Sick' },
];

const TeacherDashboard = () => {
  const [serverMessage, setServerMessage] = useState<string>("");
  const [workspaceItems, setWorkspaceItems] = useState<TeacherStudentWorkspaceItem[]>([]);
  const [workspaceLoading, setWorkspaceLoading] = useState(true);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);
  const [savingWorkspace, setSavingWorkspace] = useState(false);
  const [workspaceStatus, setWorkspaceStatus] = useState<string | null>(null);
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

    TeacherWorkspaceClient.getWorkspaceByTeacher(user.id)
      .then((teacherWorkspace) => {
        setWorkspaceItems(teacherWorkspace);
        setWorkspaceError(null);
      })
      .catch((err: unknown) => {
        if (axios.isAxiosError(err) && err.response?.status === 403) {
          setWorkspaceError('The backend is still denying teacher access to lesson note and attendance data.');
        } else if (err instanceof Error) {
          setWorkspaceError(err.message);
        } else {
          setWorkspaceError('Failed to load assigned students.');
        }

        setWorkspaceItems([]);
      })
      .finally(() => {
        setWorkspaceLoading(false);
      });
  }, [user?.id]);

  const updateStudentWorkspace = (
    studentId: string,
    changes: Partial<TeacherStudentWorkspaceItem>,
  ) => {
    setWorkspaceStatus(null);
    setWorkspaceItems((currentWorkspace) =>
      currentWorkspace.map((workspaceItem) =>
        workspaceItem.studentId === studentId
          ? { ...workspaceItem, ...changes }
          : workspaceItem,
      ),
    );
  };

  const handleSaveWorkspace = async () => {
    if (!user?.id || workspaceItems.length === 0) {
      return;
    }

    try {
      setSavingWorkspace(true);
      setWorkspaceStatus(null);

      const savedWorkspace = await Promise.all(
        workspaceItems.map((workspaceItem) =>
          TeacherWorkspaceClient.saveStudentWorkspace(user.id, workspaceItem.studentId, {
            lessonId: workspaceItem.lessonId,
            attendanceStatus: workspaceItem.attendanceStatus ?? 'ATTENDED',
            noteContent: workspaceItem.noteContent,
          }),
        ),
      );

      setWorkspaceItems(savedWorkspace);
      setWorkspaceStatus('Attendance and lesson notes saved to the backend.');
      setWorkspaceError(null);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setWorkspaceError(`Failed to save teacher workspace: ${formatResponseBodyForUi(err.response?.data ?? err.message)}`);
      } else if (err instanceof Error) {
        setWorkspaceError(err.message);
      } else {
        setWorkspaceError('Failed to save teacher workspace.');
      }
    } finally {
      setSavingWorkspace(false);
    }
  };

  const formatDate = (dateString: string) => new Date(dateString).toLocaleString();

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">Student Notes & Attendance</h1>
      {serverMessage && (
        <p className="mb-4 text-sm text-blue-700 bg-blue-50 border border-blue-100 rounded-md p-3">{serverMessage}</p>
      )}

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">My Students</h2>
            <p className="text-gray-600">
              Teachers work from student records here. Lesson scheduling stays on the boss/admin side.
            </p>
          </div>
          <button
            className="btn btn-primary self-start md:self-auto"
            onClick={handleSaveWorkspace}
            disabled={savingWorkspace}
          >
            {savingWorkspace ? 'Saving...' : 'Save Notes & Attendance'}
          </button>
        </div>

        {workspaceStatus && (
          <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {workspaceStatus}
          </div>
        )}

        <p className="text-gray-600 mb-4">
          Each student card loads its persisted attendance mark and lesson note from the backend.
        </p>

        {workspaceError && <div className="alert alert-error">{workspaceError}</div>}

        {workspaceLoading ? (
          <p className="text-gray-500">Loading assigned students...</p>
        ) : workspaceError ? null : workspaceItems.length === 0 ? (
          <p className="text-gray-500">No students are currently assigned to you.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {workspaceItems.map((workspace) => {
              return (
                <article
                  key={workspace.studentId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">Student {workspace.studentId}</h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Assigned lessons: {workspace.lessonCount}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                        Active lesson: {formatDate(workspace.scheduledAt)}
                      </p>
                    </div>
                    <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
                      Teacher Only
                    </span>
                  </div>

                  <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor={`attendance-${workspace.studentId}`}>
                      Attendance
                    </label>
                    <select
                      id={`attendance-${workspace.studentId}`}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-100"
                      value={workspace.attendanceStatus ?? 'ATTENDED'}
                      onChange={(event) =>
                        updateStudentWorkspace(workspace.studentId, {
                          attendanceStatus: event.target.value as TeacherAttendanceStatus,
                        })
                      }
                    >
                      {ATTENDANCE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor={`notes-${workspace.studentId}`}>
                      Lesson Notes
                    </label>
                    <textarea
                      id={`notes-${workspace.studentId}`}
                      className="min-h-[160px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-100"
                      value={workspace.noteContent}
                      onChange={(event) =>
                        updateStudentWorkspace(workspace.studentId, {
                          noteContent: event.target.value,
                        })
                      }
                      placeholder="Record progress, goals, and what to revisit in the next lesson."
                    />
                    {workspace.noteUpdatedAt && (
                      <p className="mt-2 text-xs text-slate-500">
                        Note saved {formatDate(workspace.noteUpdatedAt)}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="mb-6">
        <MemoPublisher
          authorRole="TEACHER"
          allowedRecipients={['ADMIN']}
          defaultRecipient="ADMIN"
          canDelete={false}
          visibleRecipientRoles={['TEACHER', 'ALL']}
        />
      </div>

      <p className="text-gray-500">Teacher role is authenticated with backend and uses this dashboard for student attendance and lesson note work only.</p>
    </div>
  );
};

export default TeacherDashboard;
