import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client'; // Import your client

type Lesson = {
  id: number;
  student: string;
  teacher: string;
  instrument: string;
  date: string;
  status: 'Completed' | 'Scheduled' | 'Pending';
};

const BossDashboard = () => {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. Protection & Data Fetching
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Mock data for now (Replace with apiClient.get('/api/lessons') later)
    const mockLessons: Lesson[] = [
      { id: 1, student: "Alice Smith", teacher: "Teacher1", instrument: "Piano", date: "2023-10-25", status: "Completed" },
      { id: 2, student: "Bob Jones", teacher: "Teacher1", instrument: "Guitar", date: "2023-10-26", status: "Scheduled" },
      { id: 3, student: "Charlie Brown", teacher: "Admin1", instrument: "Drums", date: "2023-10-26", status: "Pending" },
    ];
    
    setLessons(mockLessons);
    setLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-blue-900">Admin Overview</h1>
          <p className="text-gray-600">Monitoring all student activity</p>
        </div>
        <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm text-gray-500 uppercase font-semibold">Total Lessons</p>
          <p className="text-2xl font-bold text-blue-900">{lessons.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <p className="text-sm text-gray-500 uppercase font-semibold">Active Teachers</p>
          <p className="text-2xl font-bold text-blue-900">2</p>
        </div>
      </div>

      {/* Lessons Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Recent Lessons</h2>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 font-semibold text-gray-700">Student</th>
              <th className="p-4 font-semibold text-gray-700">Teacher</th>
              <th className="p-4 font-semibold text-gray-700">Instrument</th>
              <th className="p-4 font-semibold text-gray-700">Date</th>
              <th className="p-4 font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {lessons.map((lesson) => (
              <tr key={lesson.id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                <td className="p-4 text-gray-800 font-medium">{lesson.student}</td>
                <td className="p-4 text-gray-600">{lesson.teacher}</td>
                <td className="p-4 text-gray-600">{lesson.instrument}</td>
                <td className="p-4 text-gray-600">{lesson.date}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    lesson.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                    lesson.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {lesson.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BossDashboard;
