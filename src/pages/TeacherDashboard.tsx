import { useState, useEffect } from "react";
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
      <p className="text-gray-500">Teacher role is authenticated with backend. Lesson endpoints are not exposed in the current backend build.</p>
    </div>
  );
};

export default TeacherDashboard;