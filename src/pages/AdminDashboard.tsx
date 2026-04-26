import { useEffect, useState } from 'react';
import axios from 'axios';
import { getSecureStatus } from '../api/backendStatusService';
import { formatResponseBodyForUi } from '../api/errorFormatting';
import LessonDashboard from './LessonDashboard';
import MemoPublisher from '../components/memo/MemoPublisher';

const AdminDashboard = () => {
  const [serverMessage, setServerMessage] = useState<string>('');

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

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900">InspireMe Admin Dashboard</h1>
      <p className="text-gray-600 mb-6">
        Create, review, and cancel lessons for every teacher and student from the admin dashboard.
      </p>
      {serverMessage && <p className="mb-4 text-sm text-blue-700">{serverMessage}</p>}

      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 mb-6">
        <LessonDashboard
          embedded
          title="Studio Lesson Scheduling"
          description="Create, review, and cancel lessons for every teacher and student from the admin dashboard."
        />
      </div>

      <MemoPublisher authorRole="ADMIN" />
    </div>
  );
};

export default AdminDashboard;