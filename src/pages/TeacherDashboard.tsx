import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import type { AxiosResponse } from "axios";
import { Lesson } from "../types";

const TeacherDashboard = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [serverMessage, setServerMessage] = useState<string>("");

  useEffect(() => {
    if (import.meta.env.MODE === 'mock') {
      axiosInstance.get<Lesson[]>('/lessons')
        .then((res: AxiosResponse<Lesson[]>) => setLessons(res.data))
        .catch((err: unknown) => console.error("Fetch failed", err));
      return;
    }

    axiosInstance.get<{ message: string }>('/api/test/secure')
      .then((res: AxiosResponse<{ message: string }>) => {
        setServerMessage(res.data.message || 'Connected to backend successfully.');
      })
      .catch((err: unknown) => {
        console.error("Fetch failed", err);
        setServerMessage('Connected login token not accepted by backend yet or backend is unavailable.');
      });
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">My Schedule</h1>
      {serverMessage && (
        <p className="mb-4 text-sm text-blue-700 bg-blue-50 border border-blue-100 rounded-md p-3">{serverMessage}</p>
      )}
      {lessons.length === 0 ? (
        <p className="text-gray-500">No lessons scheduled.</p>
      ) : (
        <ul className="space-y-4">
          {lessons.map(lesson => (
            <li key={lesson.id} className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
              <p className="text-gray-800 font-medium">
                {new Date(lesson.scheduledAt).toLocaleString()}
              </p>
              <p className="text-gray-500 text-sm">Duration: {lesson.durationMinutes} min</p>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                lesson.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                lesson.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {lesson.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TeacherDashboard;