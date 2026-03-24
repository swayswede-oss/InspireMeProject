import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Remove the curly braces
import './index.css';

import { AuthProvider } from './context/authContext'; // Import your provider

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
