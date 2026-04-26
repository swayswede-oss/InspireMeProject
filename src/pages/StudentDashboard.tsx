import { useEffect, useState } from 'react';
import axios from 'axios';
import { getSecureStatus } from '../api/backendStatusService';
import { formatResponseBodyForUi } from '../api/errorFormatting';
import {
  StudentLessonHistoryItem,
  TeacherWorkspaceClient,
} from '../api/teacherWorkspaceClient';
import { useAuth } from '../context/authContext';
import MemoInbox from '../components/memo/MemoInbox';

const ATTENDANCE_LABELS: Record<string, string> = {
  ATTENDED: 'Attended',
  SAME_DAY_CANCELLATION: 'Same Day Cancellation',
  CANCELLED_ADVANCE: 'Cancellation in Advance',
  SICK: 'Sick',
  EMERGENCY: 'Emergency',
  NO_SHOW: 'No Show',
};

const StudentDashboard = () => {
  const { user } = useAuth();
  const [serverMessage, setServerMessage] = useState<string>('');
  const [historyItems, setHistoryItems] = useState<StudentLessonHistoryItem[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState<string | null>(null);

  useEffect(() => {
    getSecureStatus()
      .then((res) => {
        setServerMessage(res.data.message || 'Connected to backend successfully.');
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
      setHistoryItems([]);
      setHistoryLoading(false);
      setHistoryError('Student account information is unavailable. Please sign in again.');
      return;
    }

    setHistoryLoading(true);
    setHistoryError(null);

    TeacherWorkspaceClient.getHistoryByStudent(user.id)
      .then((items) => {
        setHistoryItems(items);
      })
      .catch((err: unknown) => {
        if (axios.isAxiosError(err)) {
          setHistoryError(
            `Failed to load lesson history: ${formatResponseBodyForUi(err.response?.data ?? err.message)}`,
          );
          return;
        }

        if (err instanceof Error) {
          setHistoryError(err.message);
          return;
        }

        setHistoryError('Failed to load lesson history.');
      })
      .finally(() => {
        setHistoryLoading(false);
      });
  }, [user?.id]);

  const formatDate = (dateString: string) => new Date(dateString).toLocaleString();

  const formatAttendance = (attendanceStatus: string | null) => {
    if (!attendanceStatus) {
      return 'Not marked yet';
    }

    return ATTENDANCE_LABELS[attendanceStatus] ?? attendanceStatus;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="mb-6 text-3xl font-bold text-blue-900">My Lesson History</h1>
      {serverMessage && (
        <p className="mb-4 rounded-md border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700">
          {serverMessage}
        </p>
      )}

      <div className="rounded-lg bg-white p-6 shadow-md">
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Attendance & Teacher Notes</h2>
          <p className="mt-2 text-gray-600">
            Review your lesson history, including attendance marks and the notes your teacher saved for each lesson.
          </p>
        </div>

        {historyError && <div className="alert alert-error mb-4">{historyError}</div>}

        {historyLoading ? (
          <p className="text-gray-500">Loading lesson history...</p>
        ) : historyError ? null : historyItems.length === 0 ? (
          <p className="text-gray-500">No lesson history is available yet.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {historyItems.map((item) => (
              <article
                key={item.lessonId}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Lesson {formatDate(item.scheduledAt)}</h3>
                    <p className="mt-1 text-sm text-slate-500">Teacher: {item.teacherId}</p>
                  </div>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700">
                    Student View
                  </span>
                </div>

                <div className="mb-4 rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Attendance</p>
                  <p className="mt-2 text-sm font-medium text-slate-900">
                    {formatAttendance(item.attendanceStatus)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.markedAt ? `Marked ${formatDate(item.markedAt)}` : 'Attendance has not been marked yet.'}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Teacher Notes</p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                    {item.noteContent.trim() ? item.noteContent : 'No lesson notes have been shared for this lesson yet.'}
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    {item.noteUpdatedAt ? `Updated ${formatDate(item.noteUpdatedAt)}` : 'No note update yet.'}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6">
        <MemoInbox
          title="Published Studio Memos"
          visibleRecipientRoles={['STUDENT', 'ALL']}
        />
      </div>
    </div>
  );
};

export default StudentDashboard;
