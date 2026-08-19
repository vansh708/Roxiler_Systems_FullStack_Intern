const { Store, Rating } = require('../models');
const { Op } = require('sequelize');

// @desc    Get all stores with filtering, searching and user's rating
// @route   GET /api/user/stores
// @access  Private (Normal User)
const getStoresForUser = async (req, res) => {
  try {
    const { search, sortBy = 'name', sortOrder = 'ASC' } = req.query;

    let whereClause = {};
    if (search) {
      whereClause = {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } }
        ]
      };
    }

    const stores = await Store.findAll({
      where: whereClause,
      order: [[sortBy, sortOrder.toUpperCase()]],
      include: [
        { model: Rating, as: 'Ratings', attributes: ['rating', 'userId', 'id'] }
      ]
    });

    const storesData = stores.map(store => {
      const data = store.toJSON();
      
      // Calculate Overall Rating
      const total = data.Ratings.reduce((sum, r) => sum + r.rating, 0);
      const avg = data.Ratings.length > 0 ? (total / data.Ratings.length).toFixed(1) : 0;
      
      // Find the current logged-in user's rating
      const myRatingObj = data.Ratings.find(r => r.userId === req.user.id);

      return {
        id: data.id,
        name: data.name,
        address: data.address,
        overallRating: avg,
        myRating: myRatingObj ? myRatingObj.rating : null,
        myRatingId: myRatingObj ? myRatingObj.id : null
      };
    });

    res.json(storesData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit a new rating
// @route   POST /api/user/ratings
// @access  Private (Normal User)
const submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    // Check if store exists
    const storeExists = await Store.findByPk(storeId);
    if (!storeExists) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Check if user already rated this store
    const existingRating = await Rating.findOne({
      where: { storeId, userId: req.user.id }
    });

    if (existingRating) {
      return res.status(400).json({ message: 'You have already rated this store. Please modify it instead.' });
    }

    const newRating = await Rating.create({
      userId: req.user.id,
      storeId,
      rating
    });

    res.status(201).json(newRating);
  } catch (error) {
    console.error('Sequelize Error details:', error.errors);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Modify an existing rating
// @route   PUT /api/user/ratings/:id
// @access  Private (Normal User)
const modifyRating = async (req, res) => {
  try {
    const { rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const existingRating = await Rating.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!existingRating) {
      return res.status(404).json({ message: 'Rating not found or unauthorized' });
    }

    existingRating.rating = rating;
    await existingRating.save();

    res.json(existingRating);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getStoresForUser,
  submitRating,
  modifyRating
};
