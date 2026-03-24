import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../api/client';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. BYPASS: Check credentials locally instead of calling the API
    if (credentials.username === 'boss1' && credentials.password === 'password123') {
      
      // 2. FAKE TOKEN: Save a dummy string so the app thinks you're logged in
      localStorage.setItem('token', 'fake-jwt-token-for-testing');
      
      console.log("Bypassed backend: Login Successful!");
      
      // 3. REDIRECT: Go to the dashboard
      navigate('/dashboard'); 
      
    } else {
      setError('Invalid demo credentials. Use boss1 / password123');
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">InspireMe Login</h2>
        
        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input
              type="text"
              className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setCredentials({ ...credentials, username: e.currentTarget.value })
              }
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setCredentials({ ...credentials, password: e.currentTarget.value })
              }
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-blue-900 text-white font-semibold rounded-md hover:bg-blue-800 transition duration-200"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
