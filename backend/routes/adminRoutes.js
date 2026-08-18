const express = require('express');
const router = express.Router();
const { 
  getDashboardStats, 
  createUser, 
  createStore, 
  getUsers, 
  getUserDetails, 
  getStores 
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All routes here are protected and require SYSTEM_ADMIN role
router.use(protect);
router.use(authorize('SYSTEM_ADMIN'));

router.get('/dashboard', getDashboardStats);
router.post('/users', createUser);
router.get('/users', getUsers);
router.get('/users/:id', getUserDetails);
router.post('/stores', createStore);
router.get('/stores', getStores);

module.exports = router;
