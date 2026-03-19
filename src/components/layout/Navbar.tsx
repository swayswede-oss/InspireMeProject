import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext";
import { UserRole } from '../../types';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // If not logged in, don't show the nav (or show a simple 'Logo')
  if (!user) {
    return (
      <nav className="bg-blue-900 text-white p-4 shadow-md">
        <div className="container mx-auto font-bold text-xl">Inspire Music</div>
      </nav>
    );
  }

  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Brand Logo */}
        <Link to="/" className="text-xl font-bold tracking-tight">
          Inspire <span className="text-blue-300">Music</span>
        </Link>

        {/* Dynamic Navigation Links based on Role */}
        <div className="flex items-center space-x-6">
          
          {/* TEACHER LINKS */}
          {user?.role === 'TEACHER' && (
            <Link to="/teacher" className="hover:text-blue-300 transition">Schedule & Attendance</Link>
          )}

          {/* STUDENT/CLIENT LINKS */}
          {user?.role === 'CLIENT' && (
            <Link to="/student" className="hover:text-blue-300 transition">My Lesson Notes</Link>
          )}

          {/* BOSS/ADMIN LINKS */}
          {(user?.role === 'BOSS' || user?.role === 'ADMIN') && (
            <>
              <Link to="/boss" className="hover:text-blue-300 transition">Overview</Link>
              <Link to="/reports" className="hover:text-blue-300 transition text-xs bg-blue-800 px-2 py-1 rounded">Reports</Link>
            </>
          )}

          {/* SHARED USER ACTIONS */}
          <div className="flex items-center space-x-4 border-l border-blue-700 pl-6">
            <div className="text-sm text-right hidden sm:block">
              <p className="font-semibold leading-none">{user?.fullName}</p>
              <p className="text-[10px] uppercase text-blue-300">{user?.role}</p>
            </div>
            
            <button 
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded text-sm font-medium transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
