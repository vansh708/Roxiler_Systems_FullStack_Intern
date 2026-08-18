import React, { useState, useEffect } from 'react';
import api from '../api';

const OwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/owner/dashboard');
        if (Array.isArray(res.data)) {
          setDashboardData(res.data);
        }
      } catch (err) { console.error(err); }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Store Owner Dashboard</h2>
      
      {dashboardData.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow text-gray-500">
          You don't have any stores registered or there is no data available yet.
        </div>
      ) : (
        <div className="space-y-8">
          {dashboardData.map(store => (
            <div key={store.storeId} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Store Header Stats */}
              <div className="bg-blue-600 text-white p-6 flex flex-col md:flex-row justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold">{store.storeName}</h3>
                  <p className="opacity-80 text-sm mt-1">Total Ratings: {store.ratingsReceived}</p>
                </div>
                <div className="mt-4 md:mt-0 bg-white/20 px-6 py-3 rounded-lg text-center backdrop-blur-sm">
                  <span className="block text-xs uppercase tracking-wider font-semibold opacity-80">Average Rating</span>
                  <span className="text-3xl font-bold text-yellow-300">★ {store.averageRating || 'N/A'}</span>
                </div>
              </div>
              
              {/* Users Who Rated */}
              <div className="p-6">
                <h4 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Users who rated this store</h4>
                {store.usersWhoRated && store.usersWhoRated.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User Name</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating Given</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {store.usersWhoRated.map((user, idx) => (
                          <tr key={idx} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.userName}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.userEmail}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-yellow-500 font-bold">★ {user.ratingSubmitted}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm italic">No ratings received yet.</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
