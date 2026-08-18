const express = require('express');
const router = express.Router();
const { getStoresForUser, submitRating, modifyRating } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('NORMAL_USER')); // Only normal users can rate

router.get('/stores', getStoresForUser);
router.post('/ratings', submitRating);
router.put('/ratings/:id', modifyRating);

module.exports = router;
