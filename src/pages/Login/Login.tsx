import React, { useState } from 'react';
import axios from 'axios';
import { login as loginRequest } from '../../features/auth/authService';
import { useAuth } from '../../context/authContext';
import { useNavigate } from 'react-router-dom';


const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);
    
    try {
      const response = await loginRequest({
        email,
        password
      });

      const { token, user } = response;
      login(token, user); 

      if (user.role === 'STUDENT') navigate('/student');
      else if (user.role === 'TEACHER') navigate('/teacher');
      else if (user.role === 'ADMIN') navigate('/admin');
      else navigate('/boss');

    } catch (error) {
      console.error(error);

      if (axios.isAxiosError(error) && error.code === 'ERR_NETWORK') {
        setErrorMessage('Cannot reach the backend at http://localhost:8080. Start the backend and try again.');
        return;
      }

      if (axios.isAxiosError(error) && (error.response?.status === 401 || error.response?.status === 403)) {
        setErrorMessage('Those credentials were rejected. Check the email and password and try again.');
        return;
      }

      setErrorMessage('Login failed due to an unexpected server response. Try again in a moment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-slate-950 px-4 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(244,114,182,0.18),_transparent_28%),linear-gradient(180deg,_rgba(15,23,42,0.96),_rgba(2,6,23,1))]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/40 shadow-2xl shadow-slate-950/50 backdrop-blur lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden border-r border-white/10 bg-transparent p-10 text-white lg:block">
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Inspire Music</p>
              <h1 className="mt-6 max-w-md text-4xl font-semibold tracking-tight text-white">Teaching, lesson notes, and studio operations in one place.</h1>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                Sign in to manage lesson schedules, review student notes, and keep the studio aligned from a single dashboard.
              </p>
            </div>

            <div className="grid gap-4 text-sm text-slate-200">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-medium text-white">Shared studio system</p>
                <p className="mt-1 text-slate-300">The login and navbar now use the same dark palette, cyan accents, and rounded card treatment.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-medium text-white">Tiptap-safe styling</p>
                <p className="mt-1 text-slate-300">Global code-block styles stay intact, so the editor surface keeps its existing highlight treatment.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white/95 p-8 sm:p-10">
          <div className="mb-8 text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-700 lg:hidden">Inspire Music</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Sign in to continue</h2>
            <p className="mt-2 text-sm text-slate-600">Access lessons, dashboards, and your teaching workspace.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {errorMessage && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {errorMessage}
              </div>
            )}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                className="block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMessage) {
                    setErrorMessage(null);
                  }
                }}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
              <input
                type="password"
                placeholder="Enter your password"
                className="block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) {
                    setErrorMessage(null);
                  }
                }}
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600 focus:outline-none focus:ring-4 focus:ring-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isSubmitting ? 'Signing in...' : 'Login'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Login;