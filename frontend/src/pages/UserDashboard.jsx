import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../api';
import Navbar from '../components/Navbar';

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
    const loadingToast = toast.loading('Submitting rating...');
    try {
      if (currentRatingId) {
        // Modify existing rating
        await api.put(`/user/ratings/${currentRatingId}`, { rating: newRatingValue });
        toast.success('Rating updated successfully!', { id: loadingToast });
      } else {
        // Submit new rating
        await api.post('/user/ratings', { storeId, rating: newRatingValue });
        toast.success('Rating submitted successfully!', { id: loadingToast });
      }
      fetchStores(); // Refresh list to get updated averages
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error submitting rating', { id: loadingToast });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar roleTitle="User Portal" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Available Stores</h2>
            <p className="text-sm text-gray-500 mt-1">Discover stores and submit your ratings.</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <input 
              type="text" 
              placeholder="Search stores..." 
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full md:w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select 
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="rating">Sort by Rating</option>
            </select>
          </div>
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
      </main>
    </div>
  );
};

export default UserDashboard;
