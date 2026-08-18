import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';

import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import OwnerDashboard from './pages/OwnerDashboard';

// Simple Logout component
const LogoutButton = () => {
  const navigate = useNavigate();
  return (
    <button 
      onClick={() => {
        localStorage.removeItem('user');
        navigate('/login');
      }}
      className="text-sm bg-red-100 text-red-600 hover:bg-red-200 px-3 py-1 rounded transition"
    >
      Logout
    </button>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
        <nav className="bg-white shadow-md p-4">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold text-blue-600">Roxiler Ratings</h1>
            {localStorage.getItem('user') && <LogoutButton />}
          </div>
        </nav>
        
        <main className="container mx-auto p-4 mt-8">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/user/dashboard" element={<UserDashboard />} />
            <Route path="/owner/dashboard" element={<OwnerDashboard />} /> 
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
