import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/authContext';
import Navbar from './components/layout/Navbar';
import { ErrorBoundary } from './components/ErrorBoundary';
import Login from './pages/Login/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { UserRole } from './types/UserRole';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import BossDashboard from './pages/BossDashboard';
import LessonDashboard from './pages/LessonDashboard';
import { LessonDashboard } from './pages/LessonDashboard';


function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />

          <main className="container mx-auto py-6">
            <Routes>
              {/* --- PUBLIC --- */}
              <Route path="/login" element={<Login />} />
              <Route
                path="/unauthorized"
                element={<h1 className="p-10 text-red-600 text-4xl font-bold">Unauthorized</h1>}
              />

              {/* --- LESSONS (All Authenticated Users) --- */}
              <Route element={<ProtectedRoute allowedRoles={[UserRole.TEACHER, UserRole.STUDENT, UserRole.BOSS, UserRole.ADMIN]} />}>
                <Route path="/lessons" element={<LessonDashboard />} />
              </Route>

              {/* --- TEACHER --- */}
              <Route element={<ProtectedRoute allowedRoles={[UserRole.TEACHER]} />}>
                <Route path="/teacher" element={<TeacherDashboard />} />
              </Route>

              {/* --- STUDENT --- */}
              <Route element={<ProtectedRoute allowedRoles={[UserRole.STUDENT]} />}>
                <Route path="/student" element={<StudentDashboard />} />
              </Route>

              {/* --- BOSS & ADMIN --- */}
              <Route element={<ProtectedRoute allowedRoles={[UserRole.BOSS, UserRole.ADMIN]} />}>
                <Route path="/boss" element={<BossDashboard />} />
              </Route>

              {/* --- FALLBACKS --- */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;