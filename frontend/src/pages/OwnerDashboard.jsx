import React, { useState, useEffect } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

const OwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/owner/dashboard');
        if (Array.isArray(res.data)) {
          setDashboardData(res.data);
        }
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar roleTitle="Store Owner" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Your Stores Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Monitor the performance and ratings of your assigned stores.</p>
        </div>

        {dashboardData.length === 0 ? (
          <div className="bg-white p-12 rounded-xl border border-dashed border-gray-300 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900">No stores assigned</h3>
            <p className="mt-1 text-sm text-gray-500">You don't have any stores registered or there is no data available yet.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {dashboardData.map(store => (
              <div key={store.storeId} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Store Header Stats */}
                <div className="bg-white border-b border-gray-200 px-6 py-5 flex flex-col md:flex-row justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{store.storeName}</h3>
                    <p className="text-indigo-600 font-medium text-sm mt-1">Average Rating: {store.averageRating || 'N/A'} ★</p>
                  </div>
                  <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-bold text-sm mt-4 md:mt-0 border border-indigo-100">
                    {store.Ratings.length} Total Review(s)
                  </div>
                </div>

                {/* Ratings Table */}
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">User Name</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Given Rating</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {store.Ratings.length > 0 ? store.Ratings.map(rating => (
                        <tr key={rating.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                            {rating.User ? rating.User.name : 'Unknown'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              {rating.rating} ★
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(rating.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan="3" className="px-6 py-8 text-center text-gray-500 text-sm">
                            No ratings have been submitted for this store yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default OwnerDashboard;
