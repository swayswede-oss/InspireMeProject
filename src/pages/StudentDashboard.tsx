import { useEffect, useState } from 'react';
import axios from 'axios';
import { getSecureStatus } from '../api/backendStatusService';
import { formatResponseBodyForUi } from '../api/errorFormatting';

const StudentDashboard = () => {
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
    <div className="p-8">
      <h1 className="text-2xl font-bold">My Lesson Notes</h1>
      {serverMessage && <p className="mt-2 text-sm text-blue-700">{serverMessage}</p>}
      <p>Welcome to your student dashboard!</p>
    </div>
  );
};

export default StudentDashboard;
