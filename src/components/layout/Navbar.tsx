import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../../context/authContext";
import { UserRole } from '../../types/UserRole';

const Navbar = () => {
  const { auth, logout } = useAuth();
  const user = auth.user;
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return (
      <nav className="bg-blue-900 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="font-bold text-xl text-white">Inspire Music</div>
          <Link to="/login" className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded text-sm font-medium transition text-white">
            Login
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tight text-white">
          Inspire <span className="text-blue-300">Music</span>
        </Link>

        <div className="flex items-center space-x-6">
          {/* LESSONS LINK (All Authenticated Users) */}
          <Link to="/lessons" className="hover:text-blue-300 transition text-white">Lessons</Link>

          {/* TEACHER LINKS */}
          {user.role === UserRole.TEACHER && (
            <Link to="/teacher" className="hover:text-blue-300 transition text-white">Schedule & Attendance</Link>
          )}

          {/* STUDENT LINKS */}
          {user.role === UserRole.STUDENT && (
            <Link to="/student" className="hover:text-blue-300 transition text-white">
              My Lesson Notes
            </Link>
          )}

          {/* BOSS/ADMIN LINKS */}
          {(user.role === UserRole.BOSS || user.role === UserRole.ADMIN) && (
            <>
              <Link to="/boss" className="hover:text-blue-300 transition text-white">Overview</Link>
              <Link to="/reports" className="hover:text-blue-300 transition text-xs bg-blue-800 px-2 py-1 rounded text-white">Reports</Link>
            </>
          )}

          <div className="flex items-center space-x-4 border-l border-blue-700 pl-6">
            <div className="text-sm text-right hidden sm:block">
              <p className="font-semibold leading-none text-white">{user.firstName} {user.lastName}</p>
              <p className="text-[10px] uppercase text-blue-300">{user.role}</p>
            </div>
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded text-sm font-medium transition text-white">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
