import { useEffect, useState } from 'react';
import { getSecureStatus } from '../api/backendStatusService';

const StudentDashboard = () => {
  const [serverMessage, setServerMessage] = useState<string>('');

  useEffect(() => {
    getSecureStatus()
      .then((res) => {
        setServerMessage(res.data.message || 'Connected to backend successfully.');
      })
      .catch(() => {
        setServerMessage('Connected login token not accepted by backend yet or backend is unavailable.');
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
