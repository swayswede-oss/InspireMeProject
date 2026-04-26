import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../../context/authContext";
import { UserRole } from '../../types/UserRole';

const Navbar = () => {
  const { auth, logout } = useAuth();
  const user = auth.user;
  const navigate = useNavigate();

  const displayName = user?.name || user?.email || 'Inspire Music';
  const overviewPath = user?.role === UserRole.ADMIN ? '/admin' : '/boss';

  const navLinkClassName =
    'text-sm font-medium text-slate-200 transition hover:text-cyan-300';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return (
      <nav className="border-b border-white/10 bg-slate-950/95 text-white shadow-lg shadow-slate-950/30 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/login" className="flex items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-semibold text-cyan-200">
              IM
            </span>
            <span>
              <span className="block text-lg font-semibold tracking-tight">Inspire Music</span>
              <span className="block text-xs uppercase tracking-[0.25em] text-slate-400">Studio Portal</span>
            </span>
          </Link>
          <Link
            to="/login"
            className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-400/20"
          >
            Sign in
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="border-b border-white/10 bg-slate-950/95 text-white shadow-lg shadow-slate-950/30 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-semibold text-cyan-200">
            IM
          </span>
          <span>
            <span className="block text-lg font-semibold tracking-tight">Inspire Music</span>
            <span className="block text-xs uppercase tracking-[0.25em] text-slate-400">Studio Portal</span>
          </span>
        </Link>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
          <div className="flex flex-wrap items-center gap-4 lg:gap-6">
            {user.role === UserRole.TEACHER && (
              <Link to="/teacher" className={navLinkClassName}>Student Notes & Attendance</Link>
            )}

            {user.role === UserRole.STUDENT && (
              <Link to="/student" className={navLinkClassName}>My Lesson History</Link>
            )}

            {(user.role === UserRole.BOSS || user.role === UserRole.ADMIN) && (
              <>
                <Link to={overviewPath} className={navLinkClassName}>Overview</Link>
                <Link to="/lessons" className={navLinkClassName}>Lesson Management</Link>
                <Link
                  to="/reports"
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  Reports
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 lg:min-w-[240px]">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold leading-none text-white">{displayName}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-cyan-200">{user.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-full border border-rose-400/30 bg-rose-500/15 px-4 py-2 text-sm font-medium text-rose-100 transition hover:border-rose-300/50 hover:bg-rose-500/25"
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
