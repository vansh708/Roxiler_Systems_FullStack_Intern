import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Frontend Validations based on PDF
    if (formData.name.length < 20 || formData.name.length > 60) {
      setIsLoading(false);
      return toast.error('Name must be between 20 and 60 characters.');
    }
    if (formData.address.length > 400) {
      setIsLoading(false);
      return toast.error('Address cannot exceed 400 characters.');
    }
    const pwdRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*_=+-]).{8,16}$/;
    if (!pwdRegex.test(formData.password)) {
      setIsLoading(false);
      return toast.error('Password must be 8-16 chars, contain 1 uppercase & 1 special character.');
    }

    try {
      const response = await api.post('/auth/register', formData);
      localStorage.setItem('user', JSON.stringify(response.data));
      toast.success('Account created successfully!');
      navigate('/user/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-white font-sans">
      
      {/* Right Side - Form (Reversed layout for register) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white relative">
        <div className="w-full max-w-md">
          
          {/* Mobile Branding */}
          <div className="flex lg:hidden items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white">
              <span className="font-bold">R</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Roxiler Systems</h1>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Create an account</h2>
            <p className="text-slate-500">Join the Roxiler store rating platform today.</p>
          </div>
          
          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input 
                type="text" 
                name="name"
                required 
                placeholder="Enter 20 to 60 characters..."
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm placeholder-slate-400"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
              <input 
                type="email" 
                name="email"
                required 
                placeholder="name@company.com"
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm placeholder-slate-400"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
              <textarea 
                name="address"
                required 
                rows="2"
                placeholder="Max 400 characters..."
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm placeholder-slate-400 resize-none"
                value={formData.address}
                onChange={handleChange}
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                name="password"
                required 
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm placeholder-slate-400"
                value={formData.password}
                onChange={handleChange}
              />
              <p className="text-xs text-slate-500 mt-2">Requires 8-16 chars, 1 uppercase, and 1 special character.</p>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors font-semibold shadow-sm disabled:opacity-70 flex justify-center items-center h-12 mt-4"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : "Create Account"}
            </button>
          </form>
          
          <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-center">
            <p className="text-sm text-slate-600">
              Already have an account? <Link to="/login" className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">Sign in</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Left Side - Branding (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 bg-slate-50 border-l border-slate-200 flex-col justify-between p-12 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-end gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Roxiler Systems</h1>
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <span className="font-bold text-xl">R</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-md mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="flex gap-1 mb-4">
              <span className="text-yellow-400 text-2xl">★</span>
              <span className="text-yellow-400 text-2xl">★</span>
              <span className="text-yellow-400 text-2xl">★</span>
              <span className="text-yellow-400 text-2xl">★</span>
              <span className="text-yellow-400 text-2xl">★</span>
            </div>
            <p className="text-slate-700 font-medium text-lg italic mb-4">
              "This platform revolutionized how we track and engage with customer ratings. Simple, secure, and incredibly fast."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                JD
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">John Doe</p>
                <p className="text-xs text-slate-500">Store Owner</p>
              </div>
            </div>
          </div>
        </div>

        {/* Abstract Background Shapes */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-indigo-300/20 blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-pink-300/20 blur-3xl"></div>
      </div>

    </div>
  );
};

export default Register;
