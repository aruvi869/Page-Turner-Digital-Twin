const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile, // ✅ import added
} = require('../controllers/userController');

const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser); // ✅ Login route
router.get('/profile', protect, getUserProfile); // ✅ Get logged-in user profile
router.put('/profile', protect, updateUserProfile); // ✅ Edit profile route

module.exports = router;
