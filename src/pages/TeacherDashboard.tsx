import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from 'axios';
import { getSecureStatus, getTeacherOnlyStatus } from "../api/backendStatusService";
import { formatResponseBodyForUi } from '../api/errorFormatting';

const TeacherDashboard = () => {
  const [serverMessage, setServerMessage] = useState<string>("");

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

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">My Schedule</h1>
      {serverMessage && (
        <p className="mb-4 text-sm text-blue-700 bg-blue-50 border border-blue-100 rounded-md p-3">{serverMessage}</p>
      )}

      {/* Lesson Management Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Lesson Management</h2>
        <p className="text-gray-600 mb-4">
          Manage your music lessons, schedule new sessions, and track student progress.
        </p>
        <Link
          to="/lessons"
          className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 shadow-md hover:shadow-lg"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          Navigate to Lesson Management Dashboard
        </Link>
      </div>

      <p className="text-gray-500">Teacher role is authenticated with backend. Lesson endpoints are not exposed in the current backend build.</p>
    </div>
  );
};

export default TeacherDashboard;