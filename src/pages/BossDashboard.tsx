import React from 'react';
import Tiptap from '../components/Editor/Tiptap';

const BossDashboard = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900">Admin Overview</h1>
      <p className="text-gray-600 mb-6">Welcome, Victor. Monitoring all lessons...</p>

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
