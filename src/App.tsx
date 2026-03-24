import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login/LoginPage'; // Adjust path if needed
import BossDashboard from './pages/BossDashboard'; // Adjust path if needed

function App() {
  return (
    <Router>
      <Routes>
        {/* Default to Login */}
        <Route path="/login" element={<Login />} />
        
        {/* The Dashboard Route */}
        <Route path="/dashboard" element={<BossDashboard />} />

        {/* Redirect any unknown path to login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
