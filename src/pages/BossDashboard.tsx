import { useEffect, useState } from 'react';
import Tiptap from '../components/Editor/Tiptap';
import { getSecureStatus } from '../api/backendStatusService';

const BossDashboard = () => {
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
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900">InspireMe Overview</h1>
      <p className="text-gray-600 mb-6">Welcome, Victor. Monitoring all lessons...</p>
      {serverMessage && <p className="mb-4 text-sm text-blue-700">{serverMessage}</p>}

      {/* 2. Wrap Tiptap in a white card to make it look professional */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Internal Announcement / Memo</h2>
        
        {/* 3. Drop the Tiptap editor here */}
        <Tiptap />
        
        <div className="mt-4 flex justify-end">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Publish Memo
          </button>
        </div>
      </div>
    </div>
  );
};

export default BossDashboard;
