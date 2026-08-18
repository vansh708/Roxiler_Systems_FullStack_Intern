import React, { useState, useEffect } from 'react';
import api from '../api';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  
  const fetchStores = async () => {
    try {
      const res = await api.get(`/user/stores?search=${search}&sortBy=${sortBy}`);
      setStores(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchStores();
  }, [search, sortBy]);

  const handleRating = async (storeId, currentRatingId, newRatingValue) => {
    try {
      if (currentRatingId) {
        // Modify existing rating
        await api.put(`/user/ratings/${currentRatingId}`, { rating: newRatingValue });
      } else {
        // Submit new rating
        await api.post('/user/ratings', { storeId, rating: newRatingValue });
      }
      fetchStores(); // Refresh list to get updated averages
    } catch (err) {
      alert(err.response?.data?.message || 'Error submitting rating');
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Store Directory</h2>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input 
          type="text" 
          placeholder="Search by name or address..." 
          className="px-4 py-2 border rounded-md w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select 
          className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="name">Sort by Name</option>
          <option value="address">Sort by Address</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.map(store => (
          <div key={store.id} className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{store.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{store.address}</p>
            
            <div className="flex justify-between items-center mb-4 bg-gray-50 p-3 rounded">
              <span className="text-sm font-medium text-gray-600">Overall Rating</span>
              <span className="text-lg font-bold text-yellow-500">★ {store.overallRating || 'N/A'}</span>
            </div>
            
            <div className="border-t pt-4">
              <span className="block text-sm font-medium text-gray-700 mb-2">
                {store.myRating ? 'Your Rating' : 'Submit a Rating'}
              </span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button 
                    key={star}
                    onClick={() => handleRating(store.id, store.myRatingId, star)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      store.myRating >= star ? 'bg-yellow-400 text-white' : 'bg-gray-200 text-gray-500 hover:bg-yellow-200'
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
        {stores.length === 0 && (
          <p className="text-gray-500 col-span-full">No stores found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
