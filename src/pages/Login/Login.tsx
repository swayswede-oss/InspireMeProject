import React, { useState } from 'react';
import axios from 'axios';
import { login as loginRequest } from '../../features/auth/authService';
import { useAuth } from '../../context/authContext'; // 1. Import useAuth
import { useNavigate } from 'react-router-dom';     // 2. Import useNavigate


const Login = () => {
  const { login } = useAuth(); // 3. Get the login function from Context
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await loginRequest({
        email,
        password
      });

      // 4. Extract token and user from Adan's response
      const { token, user } = response;
      
      // 5. CRITICAL: This tells AuthContext to store the user (with the STUDENT/TEACHER role)
      login(token, user); 
      
      console.log("Success! Role is:", user.role);

      // 6. Redirect based on role
      if (user.role === 'STUDENT') navigate('/student');
      else if (user.role === 'TEACHER') navigate('/teacher');
      else navigate('/boss');

    } catch (error) {
      console.error(error);

      if (axios.isAxiosError(error) && error.code === 'ERR_NETWORK') {
        alert("Cannot reach backend. Use npm run dev:mock with npm run mock, or start backend on http://localhost:8080.");
        return;
      }

      alert("Login failed. Check your credentials and try again.");
    }
  };

  // ... (keep the rest of your red-background return code here)


  return (
    /* REPLACE THE OLD DIV WITH THIS ONE BELOW */
    <div style={{ backgroundColor: 'red', minHeight: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      <form onSubmit={handleLogin} className="p-10 bg-white rounded shadow-xl">
        <h2 className="text-2xl font-bold mb-5 text-black">Inspire Music Login</h2>
        
        <input 
          type="email" 
          placeholder="Email" 
          className="block w-full p-2 border mb-4 text-black"
          onChange={(e) => setEmail(e.target.value)} 
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          className="block w-full p-2 border mb-4 text-black"
          onChange={(e) => setPassword(e.target.value)} 
        />
        
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;