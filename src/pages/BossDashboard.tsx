import { useEffect, useState } from 'react';
import axios from 'axios';
import Tiptap from '../components/Editor/Tiptap';
import { getSecureStatus } from '../api/backendStatusService';
import { formatResponseBodyForUi } from '../api/errorFormatting';
import LessonDashboard from './LessonDashboard';

const BossDashboard = () => {
  const [serverMessage, setServerMessage] = useState<string>('');
  const [memoContent, setMemoContent] = useState<string>('');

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
      <h1 className="text-3xl font-bold text-blue-900">InspireMe Overview</h1>
      <p className="text-gray-600 mb-6">Welcome, Victor. Monitoring all lessons and handling studio scheduling.</p>
      {serverMessage && <p className="mb-4 text-sm text-blue-700">{serverMessage}</p>}

      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 mb-6">
        <LessonDashboard
          embedded
          title="Studio Lesson Scheduling"
          description="Create, review, and cancel lessons for every teacher and student from the boss/admin dashboard."
        />
      </div>

      {/* 2. Wrap Tiptap in a white card to make it look professional */}
      <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Internal Announcement / Memo</h2>
        
        {/* 3. Drop the Tiptap editor here */}
        <Tiptap onChange={(html) => setMemoContent(html)} />
        
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => {
              console.log('Publishing memo HTML:', memoContent);
              // TODO: axios.post('/api/memos', { content: memoContent })
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Publish Memo
          </button>
        </div>
      </div>
    </div>
  );
};

export default BossDashboard;
