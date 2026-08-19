import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ roleTitle }) => {
  const navigate = useNavigate();
  
  // Try to parse the logged in user
  const userStr = localStorage.getItem('user');
  let userName = 'User';
  if (userStr) {
    try {
      const userObj = JSON.parse(userStr);
      userName = userObj.name || 'User';
    } catch (e) {}
  }

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white">
                <span className="font-bold text-sm">R</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900 hidden sm:block">Roxiler</span>
            </div>
            {/* Divider */}
            <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>
            <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{roleTitle}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-medium text-sm shadow-sm">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium text-gray-700">{userName}</span>
            </div>
            
            <button 
              onClick={handleLogout}
              className="ml-4 text-sm font-medium text-gray-500 hover:text-red-600 transition-colors flex items-center gap-1 px-3 py-2 rounded-md hover:bg-red-50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
