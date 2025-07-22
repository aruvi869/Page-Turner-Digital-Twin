const express = require('express');
const router = express.Router();

const {
  createFeedback,
  getAllFeedbacks,
} = require('../controllers/feedbackController');

// @route POST /api/feedback
// Public - anyone can submit feedback
router.post('/', createFeedback);

// @route GET /api/feedback
// Optional: protect with middleware if admin-only
// const { protect, admin } = require('../middleware/authMiddleware');
// router.get('/', protect, admin, getAllFeedbacks);

router.get('/', getAllFeedbacks);

module.exports = router;
