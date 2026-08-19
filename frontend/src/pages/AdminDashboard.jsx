import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/dashboard');
      setStats(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchStores = async () => {
    try {
      const res = await api.get('/admin/stores');
      setStores(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  const downloadCSV = () => {
    try {
      const csvHeader = 'Name,Email,Role,Address\n';
      const csvRows = users.map(u => `"${u.name}","${u.email}","${u.role}","${u.address}"`).join('\n');
      const blob = new Blob([csvHeader + csvRows], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('hidden', '');
      a.setAttribute('href', url);
      a.setAttribute('download', 'users_export.csv');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast.success('Exported to CSV successfully!');
    } catch (e) {
      toast.error('Failed to export data');
    }
  };

  const chartData = [
    { name: 'Users', count: stats.totalUsers },
    { name: 'Stores', count: stats.totalStores },
    { name: 'Ratings', count: stats.totalRatings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar roleTitle="System Admin" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Admin Console</h2>
            <p className="text-sm text-gray-500 mt-1">Manage users, stores, and platform metrics.</p>
          </div>
          <button onClick={downloadCSV} className="bg-white border border-gray-300 shadow-sm hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-lg flex items-center gap-2 transition-all text-sm">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            Export Users CSV
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8 space-x-6">
          <button 
            className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'overview' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
            {activeTab === 'overview' && <span className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-indigo-600 rounded-t-full"></span>}
          </button>
          <button 
            className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'users' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('users')}
          >
            User Directory
            {activeTab === 'users' && <span className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-indigo-600 rounded-t-full"></span>}
          </button>
          <button 
            className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === 'stores' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('stores')}
          >
            Store Directory
            {activeTab === 'stores' && <span className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-indigo-600 rounded-t-full"></span>}
          </button>
        </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Users</h3>
                <p className="text-3xl font-black mt-2 text-blue-600">{stats.totalUsers}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-full text-blue-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Stores</h3>
                <p className="text-3xl font-black mt-2 text-indigo-600">{stats.totalStores}</p>
              </div>
              <div className="p-3 bg-indigo-50 rounded-full text-indigo-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Ratings</h3>
                <p className="text-3xl font-black mt-2 text-yellow-500">{stats.totalRatings}</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-full text-yellow-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-6">
            <h3 className="text-lg font-bold mb-4 text-gray-800">System Activity Overview</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="#8884d8" />
                  <YAxis />
                  <Tooltip wrapperStyle={{ borderRadius: '8px' }} />
                  <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 border-b pb-2">Add New User</h3>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                const formData = new FormData(e.target);
                const data = Object.fromEntries(formData.entries());
                await api.post('/admin/users', data);
                e.target.reset();
                fetchUsers();
                fetchStats();
                toast.success('User added successfully!');
              } catch (err) {
                toast.error(err.response?.data?.message || 'Error adding user');
              }
            }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name (min 20 chars)</label>
                <input name="name" required minLength="20" maxLength="60" className="mt-1 w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input name="email" type="email" required className="mt-1 w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input name="password" type="password" required minLength="8" maxLength="16" className="mt-1 w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Address (Max 400 chars)</label>
                <input name="address" required maxLength="400" className="mt-1 w-full p-2 border rounded" />
              </div>
              <div className="md:col-span-2 flex justify-between items-end">
                <div className="w-1/2 pr-2">
                  <label className="block text-sm font-medium text-gray-700">Role</label>
                  <select name="role" required className="mt-1 w-full p-2 border rounded">
                    <option value="NORMAL_USER">Normal User</option>
                    <option value="STORE_OWNER">Store Owner</option>
                    <option value="SYSTEM_ADMIN">System Admin</option>
                  </select>
                </div>
                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 h-10 w-48">Create User</button>
              </div>
            </form>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">User List</h3>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Address</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map(u => (
                    <tr key={u.id}>
                      <td className="px-6 py-4 whitespace-nowrap">{u.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{u.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          u.role === 'SYSTEM_ADMIN' ? 'bg-red-100 text-red-800' : 
                          u.role === 'STORE_OWNER' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {u.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'stores' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4 border-b pb-2">Add New Store</h3>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                const formData = new FormData(e.target);
                const data = Object.fromEntries(formData.entries());
                await api.post('/admin/stores', data);
                e.target.reset();
                fetchStores();
                fetchStats();
                toast.success('Store added successfully!');
              } catch (err) {
                toast.error(err.response?.data?.message || 'Error adding store');
              }
            }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Store Name</label>
                <input name="name" required maxLength="60" className="mt-1 w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Store Email</label>
                <input name="email" type="email" required className="mt-1 w-full p-2 border rounded" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Address (Max 400 chars)</label>
                <input name="address" required maxLength="400" className="mt-1 w-full p-2 border rounded" />
              </div>
              <div className="md:col-span-2 flex justify-between items-end">
                <div className="w-1/2 pr-2">
                  <label className="block text-sm font-medium text-gray-700">Assign Store Owner</label>
                  <select name="ownerId" required className="mt-1 w-full p-2 border rounded">
                    <option value="">Select an Owner...</option>
                    {users.filter(u => u.role === 'STORE_OWNER').map(owner => (
                      <option key={owner.id} value={owner.id}>{owner.name} ({owner.email})</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded font-medium hover:bg-green-700 h-10 w-48">Create Store</button>
              </div>
            </form>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Store Directory</h3>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Store Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Address</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {stores.map(s => (
                    <tr key={s.id}>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{s.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">{s.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">{s.address}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-yellow-500 font-bold">★ {s.rating || 'N/A'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      </main>
    </div>
  );
};

export default AdminDashboard;
