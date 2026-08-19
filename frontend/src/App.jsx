import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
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
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans text-gray-900 relative overflow-hidden">
        {/* Background decorative circles */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        
        <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight">Roxiler<span className="font-light text-gray-400">Ratings</span></h1>
            {localStorage.getItem('user') && <LogoutButton />}
          </div>
        </nav>
        
        <main className="container mx-auto px-6 p-4 mt-8 relative z-10">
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
