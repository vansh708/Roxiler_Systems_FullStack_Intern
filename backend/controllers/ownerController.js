const { Store, Rating, User } = require('../models');

// @desc    Get dashboard details for the store owner
// @route   GET /api/owner/dashboard
// @access  Private (Store Owner)
const getOwnerDashboard = async (req, res) => {
  try {
    // Find all stores owned by the logged in user
    const stores = await Store.findAll({
      where: { ownerId: req.user.id },
      include: [
        {
          model: Rating,
          as: 'Ratings',
          include: [
            {
              model: User,
              as: 'User',
              attributes: ['name', 'email'] // Get the user's name and email who rated
            }
          ]
        }
      ]
    });

    if (!stores || stores.length === 0) {
      return res.json({ message: 'No stores found for this owner', data: [] });
    }

    // Process data to match PDF requirements: Average rating & List of users who rated
    const dashboardData = stores.map(store => {
      const data = store.toJSON();
      
      const total = data.Ratings.reduce((sum, r) => sum + r.rating, 0);
      const avg = data.Ratings.length > 0 ? (total / data.Ratings.length).toFixed(1) : 0;

      const usersWhoRated = data.Ratings.map(r => ({
        userName: r.User.name,
        userEmail: r.User.email,
        ratingSubmitted: r.rating,
        date: r.createdAt
      }));

      return {
        storeId: data.id,
        storeName: data.name,
        averageRating: avg,
        ratingsReceived: data.Ratings.length,
        usersWhoRated: usersWhoRated
      };
    });

    res.json(dashboardData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getOwnerDashboard
};
