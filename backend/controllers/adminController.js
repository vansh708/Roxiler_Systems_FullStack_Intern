const { User, Store, Rating, sequelize } = require('../models');
const { Op } = require('sequelize');

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private (Admin)
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({
      totalUsers,
      totalStores,
      totalRatings
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new user (normal, admin, or store owner)
// @route   POST /api/admin/users
// @access  Private (Admin)
const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    // Password validation will be the same regex logic if needed, but for admin creation, let's keep it simple or use the same
    const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*_=+-]).{8,16}$/;
    if (!regex.test(password)) {
      return res.status(400).json({ 
        message: 'Password must be 8-16 characters long, contain at least one uppercase letter and one special character.' 
      });
    }

    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      address,
      role: role || 'NORMAL_USER'
    });

    res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new store
// @route   POST /api/admin/stores
// @access  Private (Admin)
const createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    // Check if owner exists and is a store owner
    const owner = await User.findByPk(ownerId);
    if (!owner) {
      return res.status(404).json({ message: 'Owner not found' });
    }

    if (owner.role !== 'STORE_OWNER') {
      // Automatically upgrade them to STORE_OWNER if needed or just reject
      owner.role = 'STORE_OWNER';
      await owner.save();
    }

    const store = await Store.create({
      name,
      email,
      address,
      ownerId
    });

    res.status(201).json(store);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get list of users with filtering and sorting
// @route   GET /api/admin/users
// @access  Private (Admin)
const getUsers = async (req, res) => {
  try {
    const { search, role, sortBy = 'name', sortOrder = 'ASC' } = req.query;

    let whereClause = {};
    if (search) {
      whereClause = {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } }
        ]
      };
    }
    
    if (role) {
      whereClause.role = role;
    }

    const users = await User.findAll({
      where: whereClause,
      order: [[sortBy, sortOrder.toUpperCase()]],
      attributes: { exclude: ['password'] }
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user details (If Store Owner, show their store ratings)
// @route   GET /api/admin/users/:id
// @access  Private (Admin)
const getUserDetails = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Store,
          as: 'Stores',
          include: [{ model: Rating, as: 'Ratings' }]
        }
      ]
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Calculate store ratings if user is a store owner
    let data = user.toJSON();
    if (user.role === 'STORE_OWNER' && data.Stores) {
      data.Stores = data.Stores.map(store => {
        const total = store.Ratings.reduce((sum, r) => sum + r.rating, 0);
        const avg = store.Ratings.length > 0 ? (total / store.Ratings.length).toFixed(1) : 0;
        return { ...store, averageRating: avg };
      });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get list of stores with filtering and sorting
// @route   GET /api/admin/stores
// @access  Private (Admin)
const getStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', sortOrder = 'ASC' } = req.query;

    let whereClause = {};
    if (search) {
      whereClause = {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } }
        ]
      };
    }

    const stores = await Store.findAll({
      where: whereClause,
      order: [[sortBy, sortOrder.toUpperCase()]],
      include: [
        { model: Rating, as: 'Ratings', attributes: ['rating'] }
      ]
    });

    const storesWithRating = stores.map(store => {
      const data = store.toJSON();
      const total = data.Ratings.reduce((sum, r) => sum + r.rating, 0);
      const avg = data.Ratings.length > 0 ? (total / data.Ratings.length).toFixed(1) : 0;
      return {
        id: data.id,
        name: data.name,
        email: data.email,
        address: data.address,
        rating: avg
      };
    });

    res.json(storesWithRating);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardStats,
  createUser,
  createStore,
  getUsers,
  getUserDetails,
  getStores
};
