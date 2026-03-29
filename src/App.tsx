import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/authContext';
import Navbar from './components/layout/Navbar';
import Login from './pages/Login/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { UserRole } from "./types/UserRole";
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import BossDashboard from './pages/BossDashboard';
import AdministratorDashboard from './pages/AdminstratorDashboard';

function App() {
  return (
    <AuthProvider> 
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar /> 
          
          <main className="container mx-auto py-6">
            <Routes>
              {/* --- PUBLIC --- */}
              <Route path="/login" element={<Login />} />
              <Route path="/unauthorized" element={<h1 className="p-10 text-red-600 text-4xl font-bold">Unauthorized</h1>} />

              {/* --- TEACHER --- */}
              <Route element={<ProtectedRoute allowedRoles={[UserRole.TEACHER]} />}>
                <Route path="/teacher" element={<TeacherDashboard />} />
              </Route>

              {/* --- STUDENT --- */}
              <Route element={<ProtectedRoute allowedRoles={[UserRole.STUDENT]} />}>
                <Route path="/student" element={<StudentDashboard />} />
              </Route>

              {/* --- BOSS  --- */}
              <Route element={<ProtectedRoute allowedRoles={[UserRole.BOSS, UserRole.BOSS]} />}>
                <Route path="/boss" element={<BossDashboard />} />
              </Route>

              {/* --- ADMIN --- */}
              <Route element={<ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.ADMIN]} />}>
                <Route path="/admin" element={<AdministratorDashboard />} />
              </Route>

              {/* --- FALLBACKS --- */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
